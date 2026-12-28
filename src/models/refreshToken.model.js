const mongoose = require('mongoose')

const refreshTokenSchema = mongoose.Schema({
    token: {
        type: String,
        required: true,
        unique: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required:true,
        ref: "User"
    },
    expiredAt: {
        type: Date,
        required:true
    }
})

// mongoose TTL auto expires RefreshToken after expiredAt time
refreshTokenSchema.index({expiredAt: 1}, {expireAfterSeconds: 0})

module.exports = mongoose.model("RefreshToken", refreshTokenSchema)