const Joi = require('joi');

const createDisputeSchema = Joi.object({
  buyerId: Joi.number().integer().required(),
  sellerId: Joi.number().integer().required(),
  paymentId: Joi.number().integer().required(),
  postId: Joi.number().integer().required(),
  reason: Joi.string().min(5).max(500).required(),
});

const updateDisputeSchema = Joi.object({
  status: Joi.string().valid('open', 'in_progress', 'resolved', 'rejected', 'expired'),
  resolution: Joi.string().max(1000).allow(null, ''),
});

const chatMessageSchema = Joi.object({
  senderId: Joi.number().integer().required(),
  message: Joi.string().max(1000).required(),
});

const resolveDisputeSchema = Joi.object({  
  userId: Joi.number().integer().required(),
});

module.exports = {
  createDisputeSchema,
  updateDisputeSchema,
  chatMessageSchema,
  resolveDisputeSchema,
};
