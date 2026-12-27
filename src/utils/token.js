const jwt = require('jsonwebtoken')
const { accessTokenSecret, accessTokenExpiry, refreshTokenSecret, refreshTokenExpiry }= require('../config/env')

//accesstoken generate function
const generateAccessToken = (payload) => {
    return jwt.sign(payload, accessTokenSecret, { expiresIn: accessTokenExpiry });
}

//refreshtoken generate function
const generateRefreshToken = (payload) => {
    return jwt.sign(payload, refreshTokenSecret, { expiresIn: refreshTokenExpiry });
}


module.exports = { 
    generateAccessToken, 
    generateRefreshToken 
}