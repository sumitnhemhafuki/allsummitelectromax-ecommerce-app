const { Router } = require('express')
const authController = require('../controller/auth.controller') 
const authRoutes = Router();


authRoutes.post('/register',authController.register);
authRoutes.post('/verify',authController.verifyUser)

module.exports = authRoutes