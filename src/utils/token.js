const jwt = require('jsonwebtoken')
const { accessTokenSecret, accessTokenExpiry, refreshTokenSecret, refreshTokenExpiry } = require('../config/env')

//accesstoken generate function
const generateAccessToken = (payload) => {
    return jwt.sign(payload, accessTokenSecret, { expiresIn: accessTokenExpiry });
}

//refreshtoken generate function
const generateRefreshToken = (payload) => {
    return jwt.sign(payload, refreshTokenSecret, { expiresIn: refreshTokenExpiry });
}

//parse duration
parseDurationms = (date) => {
    const units = { s: 1000, min: 60 * 1000, hr: 60 * 60 * 1000, d: 24 * 60 * 60 * 1000 }
    const match = duration.match(/^(\d+)([smhd])$/)
    if (!match) throw new Error(`Invalid duration format: ${duration}`)
    return parseInt(match[1]) * units[match[2]]
}

const getRefreshTokenExpiry = () => {
    new Date(Date.now() + parseDurationms(refreshTokenExpiry))
}

module.exports = {
    generateAccessToken,
    generateRefreshToken
}