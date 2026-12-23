const mongoose = require('mongoose')
const User = require('./user.model')

const OTP_TYPES = {
        EMAIL_VERIFICATION: "EMAIL_VERIFICATION",
        RESET_PASSWORD: "RESET_PASSWORD"
}

const otpSchema = new mongoose.Schema({
    otp: {
        type: Number
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    type: {
        type: String,
        enum: Object.values(OTP_TYPES),
        required: true
    },
    expiredAt: {
        type: Date,
        required: true
    },
    invokedAt: {
        type: Date
    }
},{
    timestamps: true
})


module.exports = mongoose.model("Otp",otpSchema)
module.exports.OTP_TYPES = OTP_TYPES