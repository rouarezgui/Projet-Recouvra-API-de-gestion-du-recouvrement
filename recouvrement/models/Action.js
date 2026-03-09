const mongoose = require("mongoose")

const ActionSchema = new mongoose.Schema({
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Client"
  },
  description: String,
  date: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model("Action", ActionSchema)