const { Router } = require('express')
const authController = require('../controller/auth.controller') 
const authRoutes = Router();

//All Routes here
authRoutes.post('/register',authController.register);
authRoutes.post('/verify',authController.verifyUser);
authRoutes.post('/login',authController.login);
authRoutes.post('/forgotpassword',authController.forgotPassword);
authRoutes.post('/resetpassword',authController.resetPassword);
authRoutes.post('/resendVerificationToken',authController.resendVerificationToken)

module.exports = authRoutes