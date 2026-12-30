const mongoose = require('mongoose')

module.exports = mongoose.model('Transaction', new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['income', 'expense'], required: true },
  amount: { type: Number, required: true, min: 1 },
  category: { type: String, required: true },
  date: { type: Date, required: true },
  note: String,
  deletedAt: { type: Date, default: null }
}))