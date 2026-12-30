const router = require('express').Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

const send = (res, user) => res.json({
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' }),
  user: { name: user.name, email: user.email }
})

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body || {}
  if (!name || !email || !password || password.length < 6)
    return res.status(400).json({ message: 'Please fill all fields. Password must be at least 6 characters' })
  if (await User.findOne({ email: email.toLowerCase() }))
    return res.status(400).json({ message: 'This email is already registered' })
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) })
  send(res, user)
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {}
  const user = await User.findOne({ email: String(email).toLowerCase() })
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return res.status(400).json({ message: 'Incorrect email or password' })
  send(res, user)
})

module.exports = router