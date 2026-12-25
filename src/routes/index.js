const { Router } = require('express');
const router = Router();
const authRoutes = require('./authroute')
// const userRoutes = require('./userroute')

//All Routes here
router.use('/auth', authRoutes)
// router.use('/user',userRoutes)


module.exports = router
