const User = require('../models/user.model')
const Otp = require('../models/otp.model')
const { OTP_TYPES } = require('../models/otp.model')
const { generateOtp, getOtpExpiry } = require('../utils/otp')
const bcrypt = require('bcrypt')
const ServerError = require('../utils/servererror');

class AuthService {
    register = async (payload) => {

        //Check if user already exists
        const existingUser = await User.findOne({
            email: payload.email
        });

        //if already exist show error
        if (existingUser) {
            throw new ServerError('User already exist', 409)
        }

        //Hashing password and creating new payload
        const passwordHash = bcrypt.hashSync(payload.password, 10);
        const newPayload = {
            ...payload,         //spread operator extracts all properties of payload object
            password: passwordHash
        }

        //storing newPayload in database with hashed password
        const newUser = await User.create(newPayload);          
        const otp = generateOtp();
        await Otp.create({
            otp,
            user: newUser.ObjectId,
            type: OTP_TYPES.EMAIL_VERIFICATION,
            expiredAt: getOtpExpiry(10),
        });

        //convert newUser into object and extracted password & assign to variable named _ and ...userWithoutPassword is rest operator
        const { password: _, ...userWithoutPassword } = newUser.toObject() 


        return userWithoutPassword;         
    }
}

const authService = new AuthService();


module.exports = authService