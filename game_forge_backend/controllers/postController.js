const Post = require('../models/Post');
const Category = require('../models/Category');
const { postsSchema,postAppSchema } = require('../validation/postValidation');
const { 
  getCompletedPosts, 
  getPostsNeedingCompletion 
} = require('../utils/postPaymentUtils');
const User = require('../models/User');
const { Op } = require('sequelize');
const Payment = require('../models/payment');
const Dispute = require('../models/Dispute');
const SellerGameAccount = require('../models/SellerGameAccount');

exports.createPost = async (req, res) => {
  try {
  const { error } = postsSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
    const {
      title,
      category_id,
      description,
      price,
      sale_price,
      on_sale,
      location
    } = req.body;

    const user_id = req.user.id;

     const mediaFiles = req.files || [];
    
    
    if (mediaFiles.length === 0) {      
      return res.status(400).json({ message: '"media" is required' });
    }

    if (mediaFiles.length > 5) {
      return res.status(400).json({ message: "Max 5 media files allowed." });
    }
    const category = await Category.findByPk(category_id);
    if (!category) {
      return res.status(404).json({ message: "Invalid category_id. Category not found." });
    }

    const images = [];
    const videos = [];

   mediaFiles.forEach(file => {
      const path = file.mimetype.startsWith('image/')
        ? `/uploads/post_images/${file.filename}`
        : `/uploads/post_videos/${file.filename}`;

      file.mimetype.startsWith('image/') ? images.push(path) : videos.push(path);
    });

    const post = await Post.create({
      title,
      category_id,
      description,
      price,
      sale_price: on_sale ? sale_price : null,
      on_sale: on_sale === 'true' || on_sale === true,
      images,
      videos,
      location,
      user_id
    });

    res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    console.error("Create post error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.updatePostStatus = async (req, res) => {
  const { id } = req.params;
  const { status,rejection_reason } = req.body;

  const { error } = postAppSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const post = await Post.findByPk(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    post.status = status;
    post.rejection_reason = rejection_reason;
    await post.save();

    res.status(200).json({ message: "Post status updated", post });
  } catch (error) {
    console.error("Update post status error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getPostById = async (req, res) => {
const { id } = req.params;
const userId = req.user?.id;
const baseUrl = process.env.SERVER_URL || "http://localhost:5000";
  try {
    const post = await Post.findByPk(id,{include: [
      {
        model: User,
        as: "User", // transaction owner
        attributes: ["first_name", "last_name", "profile_image"]
      },
      {
        model: Category,        
        attributes: ["id", "name"]
      },
    ]});

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // Fetch payment & dispute only if current user is associated
   
    // 🔹 Fetch payment (only if linked to this post & logged-in user)
    const payment = await Payment.findOne({
      where: {
        post_id: post.id,
        user_id: [userId, post.user_id], // match with either token user or post owner
      },
    });

    // 🔹 Fetch dispute (only if linked to this post & logged-in user as buyer/seller)
    const dispute = await Dispute.findOne({
      where: {
        postId: post.id,
        [Op.or]: [
          { sellerId: userId },
          { buyerId: userId }
        ]
      }
    });
    if(payment && payment.image){
      payment.image = payment?.image ? baseUrl+payment?.image : null
    }
     // 🔹 Fetch Seller Game Account (only for logged-in seller)
    let seller_game_acc = null;
    if (payment) {
      seller_game_acc = await SellerGameAccount.findOne({
        where: {
          payment_id: payment.id,
          user_id: userId,
        },
      });
    }
    if (dispute && dispute.image) {
      dispute.image = baseUrl + dispute.image;
    }
    let resolutionMessage = null;
    if (dispute && dispute.resolution &&  dispute.transc_image) {
      if (dispute.resolution.startsWith("Seller")) {
        resolutionMessage = "Seller won this dispute";        
        // Only show transc_image if logged-in user is the seller (winner)
        if (dispute.sellerId === userId) {
          dispute.transc_image = baseUrl + dispute.transc_image;
        } else {
          dispute.transc_image = null; // hide it
        }
      } else if (dispute.resolution.startsWith("Buyer")) {
        
        // Only show transc_image if logged-in user is the buyer (winner)
        if (dispute.buyerId === userId) {
          dispute.transc_image = baseUrl + dispute.transc_image;
        } else {
          dispute.transc_image = null; // hide it
        }
        resolutionMessage = "Buyer won is dispute";
      }
    }
     return res.status(200).json({
      post,
      payment: payment || null,
      dispute: dispute || null,
      seller_game_acc
    });

  } catch (err) {    
    res.status(500).json({ message: "Server error",err });
  }
};

// Get related posts by same user
exports.getRelatedPostsByUserId = async (req, res) => {
  const { userId } = req.params;

  try {
    const relatedPosts = await Post.findAll({
      where: {user_id: userId }, // match the same post owner
      include: [
        {
          model: User,
          as: "User",
          attributes: ["first_name", "last_name", "profile_image"]
        },
        {
          model: Category,
          attributes: ["id", "name"]
        }
      ],
      order: [["createdAt", "DESC"]],
    });

    if (!relatedPosts.length) {
      return res.status(404).json({ message: "No related posts found" });
    }
     const url = process.env.SERVER_URL ?? "http://localhost:5000";
    const formattedPosts = relatedPosts.map(post => {
      let images = post.images;
      let videos = post.videos;
      // Handle stringified JSON or arrays
      if (typeof images === 'string') {
        try { images = JSON.parse(images); } catch { images = []; }
      }
      if (!Array.isArray(images)) images = [];
      if (typeof videos === 'string') {
        try { videos = JSON.parse(videos); } catch { videos = []; }
      }
      if (!Array.isArray(videos)) videos = [];
      images = images.map(img => img ? `${url}${img}` : null);
      videos = videos.map(vid => vid ? `${url}${vid}` : null);
      return {
        ...post.toJSON(),
        images,
        videos
      };
    });
    res.status(200).json({ relatedPosts:formattedPosts });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({
      where: {
      status: {
        [Op.in]: ['active']
      }
      },include: [
      {
        model: User,
        as: "User", // transaction owner
        attributes: ["first_name", "last_name", "profile_image"]
      },
      {
        model: Category,        
        attributes: ["id", "name"]
      },
    ]});
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
    const formattedPosts = posts.map(post => {
      let images = post.images;
      let videos = post.videos;
      // Handle stringified JSON or arrays
      if (typeof images === 'string') {
        try { images = JSON.parse(images); } catch { images = []; }
      }
      if (!Array.isArray(images)) images = [];
      if (typeof videos === 'string') {
        try { videos = JSON.parse(videos); } catch { videos = []; }
      }
      if (!Array.isArray(videos)) videos = [];
      images = images.map(img => img ? `${url}${img}` : null);
      videos = videos.map(vid => vid ? `${url}${vid}` : null);
      return {
        ...post.toJSON(),
        images,
        videos
      };
    });
    res.status(200).json({ posts: formattedPosts });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
exports.getAllPostsBack = async (req, res) => {
  try {
    const posts = await Post.findAll({
     include: [
      {
        model: User,
        as: "User", // transaction owner
        attributes: ["first_name", "last_name", "profile_image"]
      },
      {
        model: Category,        
        attributes: ["id", "name"]
      },
    ]});
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
    const formattedPosts = posts.map(post => {
      let images = post.images;
      let videos = post.videos;
      // Handle stringified JSON or arrays
      if (typeof images === 'string') {
        try { images = JSON.parse(images); } catch { images = []; }
      }
      if (!Array.isArray(images)) images = [];
      if (typeof videos === 'string') {
        try { videos = JSON.parse(videos); } catch { videos = []; }
      }
      if (!Array.isArray(videos)) videos = [];
      images = images.map(img => img ? `${url}${img}` : null);
      videos = videos.map(vid => vid ? `${url}${vid}` : null);
      return {
        ...post.toJSON(),
        images,
        videos
      };
    });
    res.status(200).json({ posts: formattedPosts });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
exports.getAllUserPosts = async (req, res) => {
  try {
    const user_id=req.user.id;
    const posts = await Post.findAll({where:{user_id}, include: [
      {
        model: User,
        as: "User", // transaction owner
        attributes: ["first_name", "last_name", "profile_image"]
      },
      {
        model: Category,        
        attributes: ["id", "name"]
      },
    ],});
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
    const formattedPosts = posts.map(post => {
      let images = post.images;
      let videos = post.videos;
      // Handle stringified JSON or arrays
      if (typeof images === 'string') {
        try { images = JSON.parse(images); } catch { images = []; }
      }
      if (!Array.isArray(images)) images = [];
      if (typeof videos === 'string') {
        try { videos = JSON.parse(videos); } catch { videos = []; }
      }
      if (!Array.isArray(videos)) videos = [];
      images = images.map(img => img ? `${url}${img}` : null);
      videos = videos.map(vid => vid ? `${url}${vid}` : null);
      return {
        ...post.toJSON(),
        images,
        videos
      };
    });
    res.status(200).json({ posts: formattedPosts });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all completed posts
exports.getCompletedPosts = async (req, res) => {
  try {
    const completedPosts = await getCompletedPosts();
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
    
    const formattedPosts = completedPosts.map(post => {
      let images = post.images;
      let videos = post.videos;
      // Handle stringified JSON or arrays
      if (typeof images === 'string') {
        try { images = JSON.parse(images); } catch { images = []; }
      }
      if (!Array.isArray(images)) images = [];
      if (typeof videos === 'string') {
        try { videos = JSON.parse(videos); } catch { videos = []; }
      }
      if (!Array.isArray(videos)) videos = [];
      images = images.map(img => img ? `${url}${img}` : null);
      videos = videos.map(vid => vid ? `${url}${vid}` : null);
      
      return {
        ...post.toJSON(),
        images,
        videos
      };
    });

    res.status(200).json({
      message: "Completed posts retrieved successfully",
      count: formattedPosts.length,
      posts: formattedPosts
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get posts that should be completed but aren't
exports.getPostsNeedingCompletion = async (req, res) => {
  try {
    const postsNeedingCompletion = await getPostsNeedingCompletion();
    const url = process.env.SERVER_URL ?? "http://localhost:5000";
    
    const formattedPosts = postsNeedingCompletion.map(post => {
      let images = post.images;
      let videos = post.videos;
      // Handle stringified JSON or arrays
      if (typeof images === 'string') {
        try { images = JSON.parse(images); } catch { images = []; }
      }
      if (!Array.isArray(images)) images = [];
      if (typeof videos === 'string') {
        try { videos = JSON.parse(videos); } catch { videos = []; }
      }
      if (!Array.isArray(videos)) videos = [];
      images = images.map(img => img ? `${url}${img}` : null);
      videos = videos.map(vid => vid ? `${url}${vid}` : null);
      
      return {
        ...post.toJSON(),
        images,
        videos
      };
    });

    res.status(200).json({
      message: "Posts needing completion retrieved successfully",
      count: formattedPosts.length,
      posts: formattedPosts
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params; // post ID
    const userId = req.user.id; // assuming you're using auth middleware

    const post = await Post.findOne({ where: { id, user_id: userId } });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.status !== 'rejected') {
      return res.status(400).json({ message: 'Only rejected posts can be deleted' });
    }

    await post.destroy(); // with paranoid: true, this is a soft delete

    res.status(200).json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};