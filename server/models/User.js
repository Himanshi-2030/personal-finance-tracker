const mongoose = require('mongoose')

module.exports = mongoose.model('User', new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  monthlyIncome: { type: Number, default: 0 },
  limit: { type: Number, default: 0 }
}))