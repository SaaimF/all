const Dispute = require('../models/Dispute');
const User = require('../models/User');
const Post = require('../models/Post');
const DisputeChat = require('../models/DisputeChat');
const Kyc = require('../models/Kyc');
const { createDisputeSchema, updateDisputeSchema, resolveDisputeSchema } = require('../validation/disputeValidation');
const { setPaymentToDispute, updatePaymentOnDisputeResolution } = require('../utils/paymentDisputeUtils');

module.exports = {
  // Create a new dispute
  async createDispute(req, res) {
    const { error } = createDisputeSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });
    try {
      const { buyerId, sellerId,paymentId, postId, reason } = req.body;
      const files = req.files || {};
      const dispute = await Dispute.create({ buyerId, sellerId, postId,paymentId, reason,image:("/uploads/dispute/" + files.image?.[0]?.filename) || null, });
      // Automatically set payment status to dispute
      await setPaymentToDispute(postId);
      
      res.status(201).json({
        ...dispute.toJSON(),
        message: 'Dispute created and payment status updated to dispute'
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  // Get all disputes (admin or for a user)
  async getDisputes(req, res) {
    try {
      const { userId, role } = req.query;
      let where = {};
      if (userId && role === 'buyer') where.buyerId = userId;
      if (userId && role === 'seller') where.sellerId = userId;
      const disputes = await Dispute.findAll({ where, include: [
        { model: User, as: 'buyer', attributes: ['id', 'username', 'email'] },
        { model: User, as: 'seller', attributes: ['id', 'username', 'email'] },
        { model: Post }
      ] });
      const baseUrl = `${req.protocol}://${req.get('host')}/uploads/`;

       // Process disputes
    for (let dispute of disputes) {
      // ✅ check expired
      if (dispute.isExpired() && dispute.status !== 'expired') {
        dispute.status = 'expired';
        await dispute.save();
      }

      // ✅ Add full URL for buyer & seller profile image
      if (dispute.buyer?.profile_image) {
        dispute.buyer.profile_image = baseUrl + dispute.buyer.profile_image;
      }
      if (dispute.seller?.profile_image) {
        dispute.seller.profile_image = baseUrl + dispute.seller.profile_image;
      }

      // ✅ Add full URL for dispute image(s)
      if (dispute.image) {
        // If single image
        dispute.image = baseUrl + dispute.image;

        // If multiple images stored as JSON/array
        if (Array.isArray(dispute.image)) {
          dispute.image = dispute.image.map(img => baseUrl + img);
        }
      }
    }
      
      res.json(disputes);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

    // Get a single dispute by ID
  async getDisputeById(req, res) {
  try {
    const { id } = req.params;
    const currentUser = req.user; // assumes middleware attaches { id, role } to req.user
    const url = process.env.SERVER_URL ?? "http://localhost:5000";

    const dispute = await Dispute.findByPk(id, {
       include: [
    { 
      model: User, 
      as: 'buyer', 
      attributes: ['id', 'first_name', 'last_name', 'email','profile_image'],
      include: [
        {
          model: Kyc,
          as: 'kyc',
          attributes: ['id', 'accountName','accountType','branchCode', 'bankName','accountNumber', 'status']
        }
      ]
    },
    { 
      model: User, 
      as: 'seller', 
      attributes: ['id', 'first_name', 'last_name', 'email','profile_image'],
      include: [
        {
          model: Kyc,
          as: 'kyc',
          attributes: ['id', 'accountName','accountType','branchCode', 'bankName','accountNumber', 'status']
        }
      ]
    },
    { model: Post }
  ]
    });

    if (!dispute) {
      return res.status(404).json({ error: 'Dispute not found' });
    }

    // ✅ Permission check
    const isBuyer = dispute.buyerId === currentUser.id;
    const isSeller = dispute.sellerId === currentUser.id;
    const isAdmin = currentUser.roles.includes('admin');

    if (!isBuyer && !isSeller && !isAdmin) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // ✅ Check if expired and update status
    if (dispute.isExpired() && dispute.status !== 'expired') {
      dispute.status = 'expired';
      await dispute.save();
    }

    const result = dispute.toJSON();

    // ✅ Dispute images
    result.image = result.image ? `${url}${result.image}` : null;

    // 🔒 Transc image visible only to winner or admin
    const winnerBuyer = result.resolution?.toLowerCase().includes("buyer");
    const winnerSeller = result.resolution?.toLowerCase().includes("seller");

    if (
      isAdmin ||
      (winnerBuyer && isBuyer) ||
      (winnerSeller && isSeller)
    ) {
      result.transc_image = result.transc_image ? `${url}${result.transc_image}` : null;
    } else {
      result.transc_image = null; // hide for unauthorized
    }

    // ✅ Buyer profile image
    if (result.buyer) {
      result.buyer.profile_image = result.buyer.profile_image
        ? `${url}${result.buyer.profile_image}`
        : null;
    }

    // ✅ Seller profile image
    if (result.seller) {
      result.seller.profile_image = result.seller.profile_image
        ? `${url}${result.seller.profile_image}`
        : null;
    }

    return res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
},
  // Update dispute status or resolution
  async updateDispute(req, res) {
    const { error } = updateDisputeSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });
    try {
      const { id } = req.params;
      const { status, resolution } = req.body;
      const dispute = await Dispute.findByPk(id);
      if (!dispute) return res.status(404).json({ error: 'Dispute not found' });
      if (status) dispute.status = status;
      if (resolution) dispute.resolution = resolution;
      await dispute.save();
      res.json(dispute);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  // Send a chat message in a dispute
  // async sendMessage(req, res) {
  //   const { error } = chatMessageSchema.validate(req.body);
  //   if (error) return res.status(400).json({ error: error.details[0].message });
  //   try {
  //     const { id } = req.params; // disputeId
  //     const { senderId, message } = req.body;
  //     const dispute = await Dispute.findByPk(id);
  //     if (!dispute) return res.status(404).json({ error: 'Dispute not found' });
  //     if (!['open', 'in_progress'].includes(dispute.status)) {
  //       return res.status(403).json({ error: 'Chat is only allowed while dispute is open or in progress' });
  //     }
  //     // Only buyer or seller can send
  //     if (![dispute.buyerId, dispute.sellerId].includes(senderId)) {
  //       return res.status(403).json({ error: 'Only buyer or seller can send messages in this dispute' });
  //     }
  //     const chat = await DisputeChat.create({ disputeId: id, senderId, message });
  //     res.status(201).json(chat);
  //   } catch (err) {
  //     res.status(400).json({ error: err.message });
  //   }
  // },

  // Get all chat messages for a dispute
// Controller function
async getMessages(req, res) {
  try {
    const { id } = req.params; // disputeId
    const dispute = await Dispute.findByPk(id);
    if (!dispute) {
      return res.status(404).json({ error: 'Dispute not found' });
    }

    // Fetch buyer & seller profiles
    const [buyer, seller] = await Promise.all([
      User.findByPk(dispute.buyerId, {
        attributes: ['id', 'first_name', 'last_name', 'profile_image', 'email']
      }),
      User.findByPk(dispute.sellerId, {
        attributes: ['id', 'first_name', 'last_name', 'profile_image', 'email']
      })
    ]);

    const url = process.env.SERVER_URL ?? "http://localhost:5000";

    // Add full profile image URLs
    if (buyer?.profile_image) {
      buyer.profile_image = `${url}${buyer.profile_image}`;
    }
    if (seller?.profile_image) {
      seller.profile_image = `${url}${seller.profile_image}`;
    }

    // Fetch all dispute messages
    const messages = await DisputeChat.findAll({
      where: { disputeId: id },
      include: [
        { 
          model: User, 
          as: 'sender', 
          attributes: ['id', 'first_name', 'last_name', 'profile_image', 'email']
        }
      ],
      order: [['createdAt', 'ASC']],
    });

    // Format messages
    const formattedMessages = messages.map(msg => {
      const m = msg.toJSON();

      if (m.sender?.profile_image) {
        m.sender.profile_image = `${url}${m.sender.profile_image}`;
      }

      // Mark sender role
      if (m.sender?.id === dispute.buyerId) {
        m.sender.role = 'buyer';
      } else if (m.sender?.id === dispute.sellerId) {
        m.sender.role = 'seller';
      } else {
        m.sender.role = 'other';
      }

      return m;
    });

    // Final response
    res.json({
      dispute,
      buyer,
      seller,
      messages: formattedMessages
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
},


  // Admin resolve dispute
  async resolveDispute(req, res) {
    const { error } = resolveDisputeSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });
    
    try {
      const { disputeId } = req.params;
      const { userId } = req.body;
      
      // Validate admin role (you can enhance this with proper auth middleware)

      const dispute = await Dispute.findByPk(disputeId, {
        include: [
          { model: User, as: 'buyer', attributes: ['id', 'first_name', 'last_name', 'profile_image'] },
          { model: User, as: 'seller', attributes: ['id', 'first_name', 'last_name', 'profile_image'] }
        ]
      });
      
      if (!dispute) {
        return res.status(404).json({ error: 'Dispute not found' });
      }
      
      if (dispute.status === 'resolved' || dispute.status === 'expired') {
        return res.status(400).json({ error: 'Dispute is already resolved or expired' });
      }
      const files = req.files || {};
      let imagePath = null;
      if (files?.image && files.image[0]?.filename) {
        imagePath = `/uploads/dispute/${files.image[0].filename}`;
      }
      // Determine winning party
      let winningUserId;
      if (dispute.buyerId === userId) {
        winningUserId = dispute.buyerId;
        dispute.status = 'resolved';
        dispute.transc_image =imagePath, 
        dispute.resolution = 'Buyer won the dispute';
      } else if (dispute.sellerId === userId) {
        winningUserId = dispute.sellerId;
        dispute.status = 'resolved';
        dispute.transc_image =imagePath, 
        dispute.resolution = 'Seller won the dispute';
      } else {
        return res.status(400).json({ error: 'Invalid userId for this dispute' });
      }
      
      await dispute.save();
      
      // Update payment status based on dispute resolution
      await updatePaymentOnDisputeResolution(disputeId, 'resolved');
      
      // Get winning user's data
      const winningUser = await User.findByPk(winningUserId, {
        attributes: ['id', 'first_name', 'last_name', 'profile_image']
      });
      
      // Get KYC data for winning user
      const kycData = await Kyc.findOne({
        where: { userId: winningUserId }
      });
      
      const response = {
        dispute: {
          id: dispute.id,
          status: dispute.status,
          resolution: dispute.resolution,
          resolvedAt: dispute.updatedAt
        },
        winningUser: {
          id: winningUser.id,
          first_name: winningUser.first_name,
          last_name: winningUser.last_name,
          profile_image: winningUser.profile_image
        },
        kyc: kycData ? {
          bankName: kycData.bankName,
          accountNumber: kycData.accountNumber,
          accountName: kycData.accountName
        } : null
      };
      
      if (!kycData) {
        response.kycStatus = 'KYC not found for winning user';
      }
      
      res.json(response);
      
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
