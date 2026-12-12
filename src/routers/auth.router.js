const express = require('express');
const authcontroller = require('../controllers/auth.contoller.js')
const router = express.Router()

router.post('/post',authcontroller.register)
router.post('/login',authcontroller.loginUser)
router.post('/logout',authcontroller.logout)
module.exports = router;