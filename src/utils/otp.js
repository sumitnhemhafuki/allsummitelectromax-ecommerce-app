const crypto = require('crypto')

const generateOtp = (length = 6) => {
    const max = Math.pow(10,length);        //Math.pow(base,exponential)
    const min = Math.pow(10,length - 1);    
    // console.log(min,max)
    return crypto.randomInt(min,max)        //math.random use gareni hunthyo tara crypto.randomInt ley cryptographically strong random number dinxa
}

const getOtpExpiry = ( minutes = 10) => {
    return new Date(Date.now() + minutes * 60 * 1000)          //add 10 min from now 
}

module.exports = { generateOtp,getOtpExpiry}