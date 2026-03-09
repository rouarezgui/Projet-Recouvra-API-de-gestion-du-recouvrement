const Joi = require('joi');

// Validation pour la création d'un paiement
const validatePaiementCreation = (data) => {
  const schema = Joi.object({
    factureId: Joi.string().required(),
    montant: Joi.number().positive().required(),
    date: Joi.date().default(Date.now)
  });
  return schema.validate(data);
};

// Validation pour la mise à jour d'un paiement
const validatePaiementUpdate = (data) => {
  const schema = Joi.object({
    factureId: Joi.string(),
    montant: Joi.number().positive(),
    date: Joi.date()
  });
  return schema.validate(data);
};

module.exports = {
  validatePaiementCreation,
  validatePaiementUpdate
};