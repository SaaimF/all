const Joi = require("joi");

const metaSchema = Joi.object({
   key: Joi.string().required(),   
   value: Joi.string().required(),   
});

module.exports = {  
  metaSchema
};