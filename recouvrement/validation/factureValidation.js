const Joi = require('joi');

// Validation pour la création d'une facture
const validateFactureCreation = (data) => {
  const schema = Joi.object({
    clientId: Joi.string().required(),
    montant: Joi.number().positive().required(),
    statut: Joi.string().valid('payée', 'impayée').default('impayée')
  });
  return schema.validate(data);
};

// Validation pour la mise à jour d'une facture
const validateFactureUpdate = (data) => {
  const schema = Joi.object({
    clientId: Joi.string(),
    montant: Joi.number().positive(),
    statut: Joi.string().valid('payée', 'impayée')
  });
  return schema.validate(data);
};

module.exports = {
  validateFactureCreation,
  validateFactureUpdate
};