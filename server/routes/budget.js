const router = require('express').Router()
const User = require('../models/User')
const Transaction = require('../models/Transaction')

router.use(require('../middleware/auth'))

const addSalary = async (user, month) => {
  const match = { user: user._id, note: 'Monthly income', date: new Date(`${month}-01`) }
  if (user.monthlyIncome > 0)
    await Transaction.updateOne(match, { type: 'income', category: 'Salary', amount: user.monthlyIncome }, { upsert: true })
  else await Transaction.deleteOne(match)
}

router.get('/', async (req, res) => {
  const user = await User.findById(req.userId)
  await addSalary(user, req.query.month)
  res.json({ monthlyIncome: user.monthlyIncome, limit: user.limit })
})

router.put('/', async (req, res) => {
  const { monthlyIncome, limit, month } = req.body
  const user = await User.findByIdAndUpdate(req.userId,
    { monthlyIncome: Number(monthlyIncome), limit: Number(limit) }, { new: true })
  await addSalary(user, month)
  res.json({ message: 'Saved' })
})

module.exports = router
