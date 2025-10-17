const Post = require('../models/Post');
const Payment = require('../models/payment');
const User = require('../models/User');

// Add amount to user's wallet when payment is approved
const addAmountToWallet = async (userId, amount) => {
  try {
    const user = await User.findByPk(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Add the amount to the user's wallet
    const newWalletBalance = parseFloat(user.wallet || 0) + parseFloat(amount);
    await user.update({ wallet: newWalletBalance });

    console.log(`Added ${amount} to wallet for user ${userId}. New balance: ${newWalletBalance}`);
    return true;
  } catch (error) {
    console.error('Error adding amount to wallet:', error);
    return false;
  }
};

// Add amount to post owner's wallet when payment is approved
const addAmountToPostOwnerWallet = async (postId, amount, paymentId = null, transferredBy = null) => {
  try {
    const post = await Post.findByPk(postId);
    if (!post) throw new Error('Post not found');
    if (!post.user_id) throw new Error('Post has no owner');

    const user = await User.findByPk(post.user_id);
    if (!user) throw new Error('Post owner not found');

    const balanceBefore = parseFloat(user.wallet || 0);
    const newWalletBalance = balanceBefore + parseFloat(amount);
    await user.update({ wallet: newWalletBalance });

    const WalletTransaction = require('../models/WalletTransaction');
    await WalletTransaction.create({
      user_id: post.user_id, // receiver
      transferred_by: transferredBy, // payer
      payment_id: paymentId, // related payment ID
      type: 'payment_received',
      amount: parseFloat(amount),
      balance_before: balanceBefore,
      balance_after: newWalletBalance,
      description: `Payment received for post: ${post.title || `Post #${postId}`}`,
      reference_id: postId,
      reference_type: 'post_payment',
      status: 'completed'
    });

    console.log(`Added ${amount} to post owner's wallet (user ${post.user_id}). New balance: ${newWalletBalance}`);
    return {
      success: true,
      userId: post.user_id,
      balanceBefore,
      balanceAfter: newWalletBalance
    };
  } catch (error) {
    console.error('Error adding amount to post owner wallet:', error);
    return { success: false, error: error.message };
  }
};


// Update post status to completed when payment is approved
const updatePostStatusOnPaymentApproval = async (postId) => {
  try {
    // Check if there's an approved payment for this post
    const approvedPayment = await Payment.findOne({
      where: { 
        post_id: postId,
        status: 'approved'
      }
    });

    if (approvedPayment) {
      // Update post status to completed
      await Post.update(
        { status: 'completed' },
        { where: { id: postId } }
      );
      
      // Add payment amount to post owner's wallet (not the buyer's wallet)
      if (approvedPayment.amount) {
        const walletResult = await addAmountToPostOwnerWallet(
          postId,
          approvedPayment.amount,
          approvedPayment.id,   // payment_id
          approvedPayment.user_id // transferred_by (payer)
        );
        if (!walletResult.success) {
          console.error('Failed to add amount to post owner wallet:', walletResult.error);
        }
      }
      
      console.log(`Post ${postId} status updated to completed due to approved payment`);
      return true;
    }

    return false;
  } catch (error) {
    console.error('Error updating post status on payment approval:', error);
    return false;
  }
};

// Check if post should be marked as completed
const shouldMarkPostAsCompleted = async (postId) => {
  try {
    // Get all payments for this post
    const payments = await Payment.findAll({
      where: { post_id: postId }
    });

    // Check if there's at least one approved payment
    const hasApprovedPayment = payments.some(payment => payment.status === 'approved');
    
    return hasApprovedPayment;
  } catch (error) {
    console.error('Error checking if post should be completed:', error);
    return false;
  }
};

// Get post completion status
const getPostCompletionStatus = async (postId) => {
  try {
    const post = await Post.findByPk(postId);
    if (!post) {
      throw new Error('Post not found');
    }

    const payments = await Payment.findAll({
      where: { post_id: postId }
    });

    const approvedPayments = payments.filter(payment => payment.status === 'approved');
    const pendingPayments = payments.filter(payment => payment.status === 'pending');
    const disputedPayments = payments.filter(payment => payment.status === 'dispute');

    return {
      postId: postId,
      postStatus: post.status,
      totalPayments: payments.length,
      approvedPayments: approvedPayments.length,
      pendingPayments: pendingPayments.length,
      disputedPayments: disputedPayments.length,
      shouldBeCompleted: approvedPayments.length > 0,
      isCompleted: post.status === 'completed'
    };
  } catch (error) {
    console.error('Error getting post completion status:', error);
    throw error;
  }
};

// Update post status based on payment status changes
const updatePostStatusOnPaymentChange = async (postId, paymentStatus, paymentData = null) => {
  try {
    if (paymentStatus === 'approved') {
      // // If payment is approved, mark post as completed
      // await Post.update(
      //   { status: 'completed' },
      //   { where: { id: postId } }
      // );
      
      // Add payment amount to post owner's wallet (not the buyer's wallet)
      if (paymentData && paymentData.amount) {
        const walletResult = await addAmountToPostOwnerWallet(postId, paymentData.amount,paymentData.id,paymentData.user_id);
        if (!walletResult.success) {
          console.error('Failed to add amount to post owner wallet:', walletResult.error);
        }
      }
      
      return true;
    } else if (paymentStatus === 'declined') {
      // If payment is declined, check if there are other approved payments
      const shouldBeCompleted = await shouldMarkPostAsCompleted(postId);
      
      if (!shouldBeCompleted) {
        // If no approved payments, keep post as active
        await Post.update(
          { status: 'active' },
          { where: { id: postId } }
        );
      }
      return true;
    } else if (paymentStatus === 'dispute') {
      // If payment is in dispute, keep post as active
      await Post.update(
        { status: 'active' },
        { where: { id: postId } }
      );
      return true;
    }

    return false;
  } catch (error) {
    console.error('Error updating post status on payment change:', error);
    return false;
  }
};

// Update post status based on payment status changes
const updatePostStatusUpd = async (postId, paymentStatus) => {
  try {
    if (paymentStatus === 'completed') {
      // If payment is approved, mark post as completed
      await Post.update(
        { status: 'completed' },
        { where: { id: postId } }
      );
      
      return true;
    } 
    return false;
  } catch (error) {
    console.error('Error updating post status on payment change:', error);
    return false;
  }
};
// Get all completed posts
const getCompletedPosts = async () => {
  try {
    const completedPosts = await Post.findAll({
      where: { status: 'completed' },
      include: [
        {
          model: require('../models/User'),
          as: 'user',
          attributes: ['id', 'first_name', 'last_name', 'email']
        },
        {
          model: require('../models/Category'),
          as: 'category',
          attributes: ['id', 'name']
        }
      ]
    });
    return completedPosts;
  } catch (error) {
    console.error('Error getting completed posts:', error);
    return [];
  }
};

// Get posts that should be completed but aren't
const getPostsNeedingCompletion = async () => {
  try {
    const allPosts = await Post.findAll({
      where: { 
        status: { [require('sequelize').Op.ne]: 'completed' }
      },
      include: [
        {
          model: require('../models/User'),
          as: 'user',
          attributes: ['id', 'first_name', 'last_name', 'email']
        }
      ]
    });

    const postsNeedingCompletion = [];

    for (const post of allPosts) {
      const shouldBeCompleted = await shouldMarkPostAsCompleted(post.id);
      if (shouldBeCompleted) {
        postsNeedingCompletion.push(post);
      }
    }

    return postsNeedingCompletion;
  } catch (error) {
    console.error('Error getting posts needing completion:', error);
    return [];
  }
};

module.exports = {
  updatePostStatusOnPaymentApproval,
  shouldMarkPostAsCompleted,
  getPostCompletionStatus,
  updatePostStatusUpd,
  updatePostStatusOnPaymentChange,
  getCompletedPosts,
  getPostsNeedingCompletion,
  addAmountToWallet,
  addAmountToPostOwnerWallet
};
