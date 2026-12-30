const router = require('express').Router()
const Transaction = require('../models/Transaction')

router.use(require('../middleware/auth'))

router.get('/', async (req, res) => {
  res.json(await Transaction.find({ user: req.userId, deletedAt: null }).sort({ date: -1 }))
})

router.get('/bin', async (req, res) => {
  res.json(await Transaction.find({ user: req.userId, deletedAt: { $ne: null } }).sort({ deletedAt: -1 }))
})

router.post('/', async (req, res) => {
  try {
    res.json(await Transaction.create({ ...req.body, user: req.userId }))
  } catch {
    res.status(400).json({ message: 'Please enter valid details' })
  }
})

router.delete('/:id', async (req, res) => {
  await Transaction.updateOne({ _id: req.params.id, user: req.userId }, { deletedAt: new Date() })
  res.json({ message: 'Moved to bin' })
})

router.put('/:id/restore', async (req, res) => {
  await Transaction.updateOne({ _id: req.params.id, user: req.userId }, { deletedAt: null })
  res.json({ message: 'Restored' })
})

router.delete('/:id/forever', async (req, res) => {
  await Transaction.deleteOne({ _id: req.params.id, user: req.userId, deletedAt: { $ne: null } })
  res.json({ message: 'Deleted forever' })
})

module.exports = router