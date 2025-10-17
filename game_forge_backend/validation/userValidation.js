const Joi = require("joi");
const complexity = require('joi-password-complexity');

const passwordComplexity = complexity({
  min: 8,
  max: 30,
  lowerCase: 1,
  upperCase: 1,
  numeric: 1,
  symbol: 1,
});

const signupSchema = Joi.object({  
  email: Joi.string().email().required(),  
  phone: Joi.string().required(),
});
const otpSchema = Joi.object({
  first_name: Joi.string().required(),
  last_name: Joi.string().required(),
  email: Joi.string().email().required(),
  phone: Joi.string().required(),
  address: Joi.string().optional(),   
  otp: Joi.string().required(),  
  password: passwordComplexity.required(),
});

const updprofile = Joi.object({
  first_name: Joi.string().optional(),
  last_name: Joi.string().optional(),
  email: Joi.string().email().optional(),
  phone: Joi.string().optional(),   
  profile_image: Joi.string().optional().allow(null),
  address: Joi.string().optional(),   
  postal_code: Joi.string().optional(),   
  present_addrs: Joi.string().optional(),   
  country: Joi.string().optional(),   
  city: Joi.string().optional(),   
});

const changePassword = Joi.object({
  currentPassword: Joi.string().required(),
  newPassword: passwordComplexity.required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

const logoutSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

const userUpdSchema = Joi.object({
    status: Joi.string().valid('blocked', 'active').required(),
    userId:Joi.number().required(),
});


module.exports = {
  signupSchema,
  userUpdSchema,
  loginSchema,
  updprofile,
  changePassword,
  otpSchema,
  refreshTokenSchema,
  logoutSchema
};