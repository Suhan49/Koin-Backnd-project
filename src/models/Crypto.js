const mongoose = require("mongoose");

const cryptoSchema = new mongoose.Schema({
  coin: {
    type: String,
    required: true
  },
  price: Number,
  marketCap: Number,
  change24h: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Crypto", cryptoSchema);