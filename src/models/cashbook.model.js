const mongoose = require("mongoose");

const cashBookSchema = new mongoose.Schema({
  date: { type: String, required: true, unique: true }, // YYYY-MM-DD
  opening: { type: Number, required: true },
  withdrawal: { type: Number, required: true },
  closing: { type: Number, required: true },
});

module.exports = mongoose.model("CashBook", cashBookSchema);
