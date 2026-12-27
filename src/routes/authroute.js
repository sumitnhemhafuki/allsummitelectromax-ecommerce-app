const { Router } = require('express')
const authController = require('../controller/auth.controller') 
const authRoutes = Router();

//All Routes here
authRoutes.post('/register',authController.register);
authRoutes.post('/verify',authController.verifyUser);
authRoutes.post('/resendVerificationToken',authController.resendVerificationToken)
authRoutes.post('/login',authController.login);

module.exports = authRoutes