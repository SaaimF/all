const Joi = require("joi");

const postsSchema = Joi.object({
  title: Joi.string().required(),
  category_id: Joi.number().required(),
  price: Joi.number().required(),
  sale_price: Joi.number().optional(),
  on_sale: Joi.boolean().optional(),
  location: Joi.string().optional().allow(null),
  description: Joi.string().allow("").optional(),
});

const postAppSchema = Joi.object({
    status: Joi.string().valid('pending', 'active', 'rejected', 'completed').required(),
    rejection_reason: Joi.when('status', {
        is: 'rejected',
        then: Joi.string().required(),
        otherwise: Joi.string().optional().allow(null, '')
    }),
});

module.exports = { postsSchema,postAppSchema };