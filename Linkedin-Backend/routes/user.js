const express = require('express')
const router = express.Router()
const UserController = require('../controllers/user')
const Authentication = require('../authentication/auth')

router.post('/register', UserController.register)
router.post('/login', UserController.login)
router.post('/google', UserController.loginThroghGmail)

router.put('/update', Authentication.auth, UserController.updateUser)
router.get('/user/:id', UserController.getProfileById)
router.post('/logout', Authentication.auth, UserController.logout)

router.get('/self', Authentication.auth, (req, res) => res.json({ user: req.user }))

module.exports = router
