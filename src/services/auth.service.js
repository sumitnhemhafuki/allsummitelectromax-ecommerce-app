const User = require('../models/user.model')
const Otp = require('../models/otp.model')
const { OTP_TYPES } = require('../models/otp.model')
const { generateOtp, getOtpExpiry } = require('../utils/otp')
const bcrypt = require('bcrypt')
const ServerError = require('../utils/servererror')
const sendOtp = require('../email/email')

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
        const otp = generateOtp();          //generate Otp and stored it in otp variable
        await Otp.create({                  //actually stored in database
            otp,
            user: newUser._id,
            type: OTP_TYPES.EMAIL_VERIFICATION,
            expiredAt: getOtpExpiry(10),
        });

        sendOtp(newUser.email,otp)
        //convert newUser into object and extracted password & assign to variable named _ and ...userWithoutPassword is rest operator
        const { password: _, ...userWithoutPassword } = newUser.toObject() 


        return userWithoutPassword;         
    }

    verifyUser = async (otp,userId) => {
        //1.Check OTP in DB for this user,if not show error
        const otpRecord = await Otp.findOne({
            user: userId, 
            otp, 
            type:OTP_TYPES.EMAIL_VERIFICATION
        })
        if (!otpRecord){
            throw  new ServerError("Invalid OTP",400)
        }
        //2.check OTP not expired
        if (otpRecord.expiredAt < new Date()){
            throw new ServerError ("OTP has Expired", 400)
        }
        
        //3.check OTP not already used
        if(otpRecord.invokedAt) {
            throw new ServerError("OTP is already used",400)
        }
        
        //4.Mark OTP as used
        await Otp.findByIdAndUpdate(otpRecord._id, { invokedAt: new Date() })
        
        //5.Mark user as verified true
        await User.findByIdAndUpdate(userId, {isVerified: true })
        
        //6. return User verified Successfully
        return {message: "User verified Successfully"}

    }
    
}
const authService = new AuthService();


module.exports = authService