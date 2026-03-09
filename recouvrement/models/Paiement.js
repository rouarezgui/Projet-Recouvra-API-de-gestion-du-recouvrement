const mongoose = require("mongoose")

const PaiementSchema = new mongoose.Schema({
  factureId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Facture"
  },
  montant: Number,
  date: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model("Paiement", PaiementSchema)