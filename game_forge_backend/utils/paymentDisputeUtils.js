const Payment = require('../models/payment');
const Dispute = require('../models/Dispute');

// Update payment status to dispute when a dispute is created
const setPaymentToDispute = async (postId) => {
  try {
    const payments = await Payment.findAll({
      where: { post_id: postId }
    });

    // Update all payments for this post to dispute status
    for (const payment of payments) {
      if (payment.status === 'pending' || payment.status === 'approved') {
        await payment.update({ status: 'dispute' });
      }
    }

    return true;
  } catch (error) {
    console.error('Error setting payment to dispute:', error);
    return false;
  }
};

// Update payment status based on dispute resolution
const updatePaymentOnDisputeResolution = async (disputeId, resolution) => {
  try {
    const dispute = await Dispute.findByPk(disputeId);
    if (!dispute) {
      throw new Error('Dispute not found');
    }

    const payments = await Payment.findAll({
      where: { post_id: dispute.postId }
    });

    // Update payment status based on dispute resolution
    for (const payment of payments) {
      if (payment.status === 'dispute') {
        if (resolution === 'resolved') {
          // If dispute is resolved, keep payment in dispute status
          // Admin will manually decide final status
          await payment.update({ status: 'completed' });
        } else if (resolution === 'rejected') {
          // If dispute is rejected, return payment to pending
          await payment.update({ status: 'pending' });
        }
      }
    }

    return true;
  } catch (error) {
    console.error('Error updating payment on dispute resolution:', error);
    return false;
  }
};

// Check if a post has any payments in dispute status
const hasDisputedPayments = async (postId) => {
  try {
    const disputedPayment = await Payment.findOne({
      where: { 
        post_id: postId,
        status: 'dispute'
      }
    });
    return !!disputedPayment;
  } catch (error) {
    console.error('Error checking disputed payments:', error);
    return false;
  }
};

// Get all payments in dispute status for a specific post
const getDisputedPayments = async (postId) => {
  try {
    const payments = await Payment.findAll({
      where: { 
        post_id: postId,
        status: 'dispute'
      },
      include: [
        {
          model: require('../models/User'),
          as: 'user',
          attributes: ['id', 'first_name', 'last_name', 'email']
        }
      ]
    });
    return payments;
  } catch (error) {
    console.error('Error getting disputed payments:', error);
    return [];
  }
};

// Resolve payment after dispute is settled (admin function)
const resolveDisputedPayment = async (paymentId, finalStatus, rejectionReason = null) => {
  try {
    const payment = await Payment.findByPk(paymentId);
    if (!payment) {
      throw new Error('Payment not found');
    }

    if (payment.status !== 'dispute') {
      throw new Error('Payment is not in dispute status');
    }

    const updateData = { status: finalStatus };
    if (finalStatus === 'declined' && rejectionReason) {
      updateData.rejection_reason = rejectionReason;
    }

    await payment.update(updateData);
    return payment;
  } catch (error) {
    console.error('Error resolving disputed payment:', error);
    throw error;
  }
};

// Get all payments currently in dispute status
const getAllDisputedPayments = async () => {
  try {
    const payments = await Payment.findAll({
      where: { status: 'dispute' },
      include: [
        {
          model: require('../models/User'),
          as: 'user',
          attributes: ['id', 'first_name', 'last_name', 'email']
        },
        {
          model: require('../models/Post'),
          as: 'post',
          attributes: ['id', 'title']
        }
      ]
    });
    return payments;
  } catch (error) {
    console.error('Error getting all disputed payments:', error);
    return [];
  }
};

module.exports = {
  setPaymentToDispute,
  updatePaymentOnDisputeResolution,
  hasDisputedPayments,
  getDisputedPayments,
  resolveDisputedPayment,
  getAllDisputedPayments
};
