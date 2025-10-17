const Joi = require("joi");

const paymentSchema = Joi.object({            
    post_id: Joi.number().required(),    
});

const updpaymentSchema = Joi.object({  
  status: Joi.string().valid("pending", "approved", "declined", "dispute").required(),    
  rejectionReason: Joi.when('status', {
    is: 'rejected',
    then: Joi.string().required(),
    otherwise: Joi.string().optional().allow(null, '')
  }),
});
const updpaymentUserSchema = Joi.object({  
  status: Joi.string().valid("completed").required(),    
});

module.exports = {
  paymentSchema,
  updpaymentSchema,
  updpaymentUserSchema
};