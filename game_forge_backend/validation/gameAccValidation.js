const Joi = require("joi");

const gameAccSchema = Joi.object({  
    username: Joi.string().required(),
    password: Joi.string().required(),
    payment_id: Joi.number().required(),
  });
  
  module.exports = {
    gameAccSchema    
  };