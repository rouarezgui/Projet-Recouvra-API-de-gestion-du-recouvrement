const mongoose = require("mongoose")

const FactureSchema = new mongoose.Schema({
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Client"
  },
  montant: Number,
  statut: {
    type: String,
    enum: ["payée", "impayée"],
    default: "impayée"
  }
})

module.exports = mongoose.model("Facture", FactureSchema)