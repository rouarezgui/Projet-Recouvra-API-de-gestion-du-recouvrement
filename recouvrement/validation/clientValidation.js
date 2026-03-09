const Joi = require('joi');

// Validation pour la création d'un client
const validateClientCreation = (data) => {
  const schema = Joi.object({
    nom: Joi.string().required(),
    prenom: Joi.string().required(),
    email: Joi.string().email().required(),
    telephone: Joi.string().required(),
    adresse: Joi.string().required()
  });
  return schema.validate(data);
};

// Validation pour la mise à jour d'un client
const validateClientUpdate = (data) => {
  const schema = Joi.object({
    nom: Joi.string(),
    prenom: Joi.string(),
    email: Joi.string().email(),
    telephone: Joi.string(),
    adresse: Joi.string()
  });
  return schema.validate(data);
};

module.exports = {
  validateClientCreation,
  validateClientUpdate
};