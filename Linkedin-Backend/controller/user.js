const User = require('../models/user')
const bcryptjs = require('bcryptjs')
const { OAuth2Client } = require('google-auth-library')
const jwt = require('jsonwebtoken')
const NotificationModal = require('../models/notification')

const cookieOptions = { httpOnly: true, secure: false, sameSite: 'Lax' }
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)

// Google Login
exports.loginThroghGmail = async (req, res) => {
  try {
    const { token } = req.body
    const ticket = await client.verifyIdToken({ idToken: token, audience: process.env.GOOGLE_CLIENT_ID })
    const payload = ticket.getPayload()
    const { sub, email, name, picture } = payload

    let userExist = await User.findOne({ email })
    if (!userExist) {
      userExist = new User({ googleId: sub, email, f_name: name, profilePic: picture })
      await userExist.save()
    }

    const jwttoken = jwt.sign({ userId: userExist._id }, process.env.JWT_PRIVATE_KEY)
    res.cookie('token', jwttoken, cookieOptions)
    res.status(200).json({ user: userExist })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error', message: err.message })
  }
}

// Register
exports.register = async (req, res) => {
  try {
    const { email, password, f_name } = req.body
    const isUserExist = await User.findOne({ email })
    if (isUserExist) return res.status(400).json({ error: 'User already exists' })

    const hashedPassword = await bcryptjs.hash(password, 10)
    const newUser = new User({ email, password: hashedPassword, f_name })
    await newUser.save()
    res.status(201).json({ message: 'User registered successfully', success: 'yes', data: newUser })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error', message: err.message })
  }
}

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body
    const userExist = await User.findOne({ email })
    if (!userExist) return res.status(400).json({ error: 'Invalid credentials' })
    if (!userExist.password) return res.status(400).json({ error: 'Please login through Google' })

    const isMatch = await bcryptjs.compare(password, userExist.password)
    if (!isMatch) return res.status(400).json({ error: 'Invalid credentials' })

    const token = jwt.sign({ userId: userExist._id }, process.env.JWT_PRIVATE_KEY)
    res.cookie('token', token, cookieOptions)
    res.status(200).json({ user: userExist })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error', message: err.message })
  }
}

// Update user
exports.updateUser = async (req, res) => {
  try {
    const { user } = req.body
    const isExist = await User.findById(req.user._id)
    if (!isExist) return res.status(400).json({ error: 'User Does not exist' })

    Object.assign(isExist, user)
    await isExist.save()
    res.status(200).json({ message: 'Updated successfully', user: isExist })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error', message: err.message })
  }
}

// Get profile by ID
exports.getProfileById = async (req, res) => {
  try {
    const { id } = req.params
    const isExist = await User.findById(id)
    if (!isExist) return res.status(400).json({ error: 'User not found' })
    res.status(200).json({ user: isExist })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Server error', message: err.message })
  }
}

// Logout
exports.logout = async (req, res) => {
  res.clearCookie('token', cookieOptions).json({ message: 'Logged out successfully' })
}
