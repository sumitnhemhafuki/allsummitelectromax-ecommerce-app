const mongoose = require('mongoose')
// const { Boolean } = require('zod')

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    phoneNo: {
        type: Number,
    },
    address: {
        permanent: {
            street: { type: String },
            city: { type: String },
            state: { type: String },
            country: { type: String },
            postalcode: { type: String }
        },
        temporary: {
            street: { type: String },
            city: { type: String },
            state: { type: String },
            country: { type: String },
            postalcode: { type: String }
        }
    },
    imageurl: {
        type: String
    },
    isVerified: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
})

module.exports = mongoose.model("User", userSchema) 