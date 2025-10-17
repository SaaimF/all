const Joi = require("joi");

const kycSchema = Joi.object({
  documentNumber: Joi.string().required(),
  accountName: Joi.string().required(),
  accountNumber: Joi.string().required(),
  bankName: Joi.string().required(),
  address: Joi.string().required(),
  branchCode: Joi.string().required(),
  accountType: Joi.string().valid("savings", "current").required(),
  // frontImage: Joi.string().required(),
  // backImage: Joi.string().required(),
  // profileImage: Joi.string().required(),
  // cardImage: Joi.string().required(),  
  dob: Joi.string().required(),
  databaseError: Joi.string().optional().allow(null),
});
const kycAppSchema = Joi.object({
   status: Joi.string().required(),
    rejectionReason: Joi.when('status', {
      is: 'rejected',
      then: Joi.string().required(),
      otherwise: Joi.string().optional().allow(null, '')
    }),
});

module.exports = {
  kycSchema,
  kycAppSchema
};