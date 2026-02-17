const Joi = require('joi');

const validateRegistration = (data) => {
  const schema = Joi.object({
    fullName: Joi.string().min(2).max(100).required(),
    birthDate: Joi.date().max('now').required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid('admin', 'user').optional()
  });

  return schema.validate(data, { abortEarly: false });
};

const validateLogin = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  });

  return schema.validate(data);
};

module.exports = {
  validateRegistration,
  validateLogin
};