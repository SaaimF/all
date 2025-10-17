const Payment = require("../models/payment");
const Post = require("../models/Post");
const User = require("../models/User");
const { paymentSchema, updpaymentSchema,updpaymentUserSchema } = require("../validation/paymentValidation");
const { 
  getAllDisputedPayments, 
  getDisputedPayments, 
  resolveDisputedPayment,
  hasDisputedPayments 
} = require("../utils/paymentDisputeUtils");
const { 
  updatePostStatusOnPaymentChange,
  getPostCompletionStatus, 
  updatePostStatusUpd
} = require("../utils/postPaymentUtils");
const WalletTransaction = require("../models/WalletTransaction");
const Dispute = require("../models/Dispute");

exports.createPayment = async (req, res) => {
  try {
    const { error } = paymentSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const { post_id } = req.body;
    const user_id = req.user.id;    
    const files = req.files || {};
    const post = await Post.findOne({ where: { id: post_id } });
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    if (post.status === 'completed') {
      return res.status(404).json({ message: 'Post is completed cannot be paid for' });
    }
    if (post.status !== 'active') {
      return res.status(404).json({ message: 'Post not approved' });
    }

    
    const amount = post.on_sale ? post.sale_price : post.price;
    const file = files.length > 0 ? "/uploads/payment/" + files[0].filename : null;

       let existingPayment = await Payment.findOne({
      where: { post_id, user_id }
    });

    if (existingPayment) {
      if (existingPayment.status === "declined") {
        // update to pending
        await existingPayment.update({
          status: "pending",
          image: file || existingPayment.image, // keep old image if new not provided
          amount
        });
        return res.status(200).json({ message: "Payment updated to pending", payment: existingPayment });
      } else {
        // don’t update for other statuses
        return res.status(200).json({ message: "Payment already exists", payment: existingPayment });
      }
    }

    const payment = await Payment.create({ 
        image:file,
        post_id,
        user_id,
        amount
     });
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPayments = async (req, res) => {
  try {    
    const payments = await Payment.findAll({
      include: [
        {
          model: User,
          as:"user",
          attributes: ['first_name','last_name', 'profile_image']  // user name and image
        },
        {
          model: Post,
          as:"post",
          attributes: ['title']  // post name
        }, {
          model: Dispute,
          as: "dispute",
          attributes: ["id"] // dispute id
        }
      ]
    });
    const url=process.env.SERVER_URL ?? "localhost:5000";
     const formattedPayments = payments.map(payment => {
      return {
        id: payment.id,
        image: payment.image ? `${url}${payment.image}` : null,
        status: payment.status,
        amount: payment.amount,
        createdAt: payment.createdAt,
        user: payment.user
          ? {
              first_name: payment.user.first_name,
              last_name: payment.user.last_name,
              image: payment?.user?.profile_image ? `/uploads/users/${payment?.user?.profile_image}` : null
            }
          : null,
        post: payment.post
          ? {
              title: payment.post.title
            }
          : null,
          dispute: payment.dispute
          ? { id: payment.dispute.id }
          : null
      };
    });

    res.status(200).json(formattedPayments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findOne({
      where: { id: req.params.id },
      include: [
        {
          model: User,
          as: "user",
          attributes: ["first_name", "last_name", "profile_image"]
        }
      ]
    });    
    const url = process.env.SERVER_URL ?? "localhost:5000";
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    const formattedPayment = {
      id: payment.id,
      image: payment.image ? `${url}${payment.image}` : null,
      status: payment.status,
      amount: payment.amount,
      createdAt: payment.createdAt,
      user: payment.user
        ? {
            first_name: payment.user.first_name,
            last_name: payment.user.last_name,
            image: payment.user.profile_image ? `${url}/uploads/users/${payment.user.profile_image}` : null
          }
        : null
    };
    res.status(200).json(formattedPayment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSellerPaymentById = async (req, res) => {
  try {
    const user_id = req.user.id;    
    const post_id = req.params.id;

    const payment = await Payment.findOne({
      where: { post_id },
      include: [
        {
          model: User,
          as: "user",
          attributes: ["first_name", "last_name", "profile_image"]
        },{
          model: Post,
          as: "post",
          attributes: ["id", "user_id"],
          where: { user_id } 
        }
      ]
    });

    const url = process.env.SERVER_URL ?? "http://localhost:5000";

    if (!payment) return res.status(404).json({ message: "Payment not found" });

    const formattedPayment = {
      id: payment.id,
      image: payment.image ? `${url}${payment.image}` : null,
      status: payment.status,
      amount: payment.amount,
      createdAt: payment.createdAt,
      user: payment.user
        ? {
            first_name: payment.user.first_name,
            last_name: payment.user.last_name,
            image: payment.user.profile_image
              ? `${url}/uploads/users/${payment.user.profile_image}`
              : null
          }
        : null,
    };

    res.status(200).json(formattedPayment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getUserPaymentById = async (req, res) => {
  try {
    const user_id = req.user.id;    
    const post_id = req.params.id;

    const payment = await Payment.findOne({
      where: { user_id, post_id },
      include: [
        {
          model: User,
          as: "user",
          attributes: ["first_name", "last_name", "profile_image"]
        }
      ]
    });

    const url = process.env.SERVER_URL ?? "http://localhost:5000";

    if (!payment) return res.status(404).json({ message: "Payment not found" });

    // Fetch wallet transactions for this post & user
    const transactions = await WalletTransaction.findAll({
      where: { user_id, reference_id: post_id },
      attributes: [
        "id",
        "type",
        "amount",
        "balance_before",
        "balance_after",
        "description",
        "status",
        "createdAt"
      ],
      order: [["createdAt", "DESC"]]
    });

    const formattedPayment = {
      id: payment.id,
      image: payment.image ? `${url}${payment.image}` : null,
      status: payment.status,
      amount: payment.amount,
      createdAt: payment.createdAt,
      user: payment.user
        ? {
            first_name: payment.user.first_name,
            last_name: payment.user.last_name,
            image: payment.user.profile_image
              ? `${url}/uploads/users/${payment.user.profile_image}`
              : null
          }
        : null,
      transactions: transactions.map(tx => ({
        id: tx.id,
        type: tx.type,
        amount: tx.amount,
        balance_before: tx.balance_before,
        balance_after: tx.balance_after,
        description: tx.description,
        status: tx.status,
        createdAt: tx.createdAt
      }))
    };

    res.status(200).json(formattedPayment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserPayments = async (req, res) => {
  try {
    const user_id = req.user.id;    
    const baseUrl = process.env.SERVER_URL || "http://localhost:5000";

    const transactions = await WalletTransaction.findAll({
      where: { user_id },
      attributes: [
        "id",
        "reference_id",
        "type",
        "amount",
        "balance_before",
        "balance_after",
        "description",
        "status",
        "createdAt",
        "transferred_by" // make sure this is in attributes
      ],
      include: [
        {
          model: User,
          as: "User", // transaction owner
          attributes: ["first_name", "last_name", "profile_image"]
        },
        {
          model: User,
          as: "TransferredBy", // person who did the transfer
          attributes: ["first_name", "last_name", "profile_image"]
        }
      ],
      order: [["createdAt", "DESC"]],
      raw: true,
      nest: true
    });
    
    // Format the transactions to add image URLs
    const formattedTransactions = transactions.map(tx => ({
      ...tx,
      TransferredBy: {
        ...tx.TransferredBy,
        image: tx.TransferredBy?.profile_image ? `${baseUrl}${tx.TransferredBy.profile_image}` : null
      }
    }));
    res.json(formattedTransactions);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




exports.updatePayment = async (req, res) => {
  try {
    const { error } = updpaymentSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const payment = await Payment.findByPk(req.params.id);
    
    const { status, rejectionReason } = req.body;
    if (!payment) return res.status(404).json({ message: "Payment not found" });

    // Store old status for comparison
    const oldStatus = payment.status;  
    
    await payment.update({ status, rejection_reason: rejectionReason });
    
    // Update post status if payment status changed
    if (oldStatus !== status) {
      // Pass payment data to handle wallet updates (amount goes to post owner, not buyer)
      const paymentData = {
        amount: payment.amount,
        id: payment.id,
        user_id: payment.user_id,
      };
      await updatePostStatusOnPaymentChange(payment.post_id, status, paymentData);      
      
    }

    res.status(200).json({
      ...payment.toJSON(),
      message: `Payment ${status} successfully. Post status updated accordingly.`
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePaymentByUser = async (req, res) => {
  try {
    const { error } = updpaymentUserSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    const payment = await Payment.findByPk(req.params.id);
    
    const { status } = req.body;
    if (!payment) return res.status(404).json({ message: "Payment not found" });

        // Store old status for comparison
    const oldStatus = payment.status;

    // If user sent "approved", move it directly to "completed"
    let finalStatus = status;
    if (status === 'approved') {
      finalStatus = 'completed';
    }

    await payment.update({ status: finalStatus, rejection_reason: rejectionReason });
    await updatePostStatusUpd(payment.post_id, status);
    res.status(200).json({
      ...payment.toJSON(),
      message: `Payment ${status} successfull.`
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByPk(req.params.id);
    if (!payment) return res.status(404).json({ message: "Payment not found" });

    await payment.destroy();
    res.status(200).json({ message: "Payment deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all payments in dispute status (admin only)
exports.getDisputedPayments = async (req, res) => {
  try {
    const disputedPayments = await getAllDisputedPayments();
    const url = process.env.SERVER_URL ?? "localhost:5000";
    
    const formattedPayments = disputedPayments.map(payment => {
      return {
        id: payment.id,
        image: payment.image ? `${url}${payment.image}` : null,
        status: payment.status,
        amount: payment.amount,
        createdAt: payment.createdAt,
        user: payment.user
          ? {
              id: payment.user.id,
              first_name: payment.user.first_name,
              last_name: payment.user.last_name,
              email: payment.user.email
            }
          : null,
        post: payment.post
          ? {
              id: payment.post.id,
              title: payment.post.title
            }
          : null
      };
    });

    res.status(200).json({
      message: "Disputed payments retrieved successfully",
      count: formattedPayments.length,
      payments: formattedPayments
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get disputed payments for a specific post
exports.getDisputedPaymentsByPost = async (req, res) => {
  try {
    const { postId } = req.params;
    const disputedPayments = await getDisputedPayments(postId);
    const url = process.env.SERVER_URL ?? "localhost:5000";
    
    const formattedPayments = disputedPayments.map(payment => {
      return {
        id: payment.id,
        image: payment.image ? `${url}${payment.image}` : null,
        status: payment.status,
        amount: payment.amount,
        createdAt: payment.createdAt,
        user: payment.user
          ? {
              id: payment.user.id,
              first_name: payment.user.first_name,
              last_name: payment.user.last_name,
              email: payment.user.email
            }
          : null
      };
    });

    res.status(200).json({
      message: "Disputed payments for post retrieved successfully",
      count: formattedPayments.length,
      payments: formattedPayments
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Resolve a disputed payment (admin only)
exports.resolveDisputedPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { finalStatus, rejectionReason } = req.body;

    if (!['approved', 'declined'].includes(finalStatus)) {
      return res.status(400).json({ 
        message: "Final status must be either 'approved' or 'declined'" 
      });
    }

    if (finalStatus === 'declined' && !rejectionReason) {
      return res.status(400).json({ 
        message: "Rejection reason is required when declining a payment" 
      });
    }

    const resolvedPayment = await resolveDisputedPayment(paymentId, finalStatus, rejectionReason);
    
    // Update post status based on payment resolution
    const paymentData = {
      amount: resolvedPayment.amount
    };
    await updatePostStatusOnPaymentChange(resolvedPayment.post_id, finalStatus, paymentData);
    
    res.status(200).json({
      message: `Payment ${finalStatus} successfully. Post status updated accordingly.`,
      payment: resolvedPayment
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Check if a post has disputed payments
exports.checkDisputedPayments = async (req, res) => {
  try {
    const { postId } = req.params;
    const hasDisputed = await hasDisputedPayments(postId);
    
    res.status(200).json({
      hasDisputedPayments: hasDisputed,
      postId: postId
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get post completion status
exports.getPostCompletionStatus = async (req, res) => {
  try {
    const { postId } = req.params;
    const completionStatus = await getPostCompletionStatus(postId);
    
    res.status(200).json({
      message: "Post completion status retrieved successfully",
      completionStatus
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
