const { Router } = require('express')
const authController = require('../controller/auth.controller') 
const authRoutes = Router();


authRoutes.post('/register',authController.register);

module.exports = authRoutes