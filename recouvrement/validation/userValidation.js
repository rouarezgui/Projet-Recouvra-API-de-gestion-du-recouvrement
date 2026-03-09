const Joi = require('joi');

// Validation pour la création d'un utilisateur
const validateUserCreation = (data) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid('agent', 'manager', 'admin').default('agent')
  });
  return schema.validate(data);
};

// Validation pour la mise à jour d'un utilisateur
const validateUserUpdate = (data) => {
  const schema = Joi.object({
    name: Joi.string(),
    email: Joi.string().email(),
    password: Joi.string().min(6),
    role: Joi.string().valid('agent', 'manager', 'admin')
  });
  return schema.validate(data);
};

module.exports = {
  validateUserCreation,
  validateUserUpdate
};