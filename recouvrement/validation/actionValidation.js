const Joi = require('joi');

// Validation pour la création d'une action
const validateActionCreation = (data) => {
  const schema = Joi.object({
    clientId: Joi.string().required(),
    description: Joi.string().required(),
    date: Joi.date().default(Date.now)
  });
  return schema.validate(data);
};

// Validation pour la mise à jour d'une action
const validateActionUpdate = (data) => {
  const schema = Joi.object({
    clientId: Joi.string(),
    description: Joi.string(),
    date: Joi.date()
  });
  return schema.validate(data);
};

module.exports = {
  validateActionCreation,
  validateActionUpdate
};