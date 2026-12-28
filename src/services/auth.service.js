const User = require('../models/user.model')
const Otp = require('../models/otp.model')
const RefreshToken = require('../models/refreshToken.model')
const { OTP_TYPES } = require('../models/otp.model')
const { generateOtp, getOtpExpiry } = require('../utils/otp')
const bcrypt = require('bcrypt')
const ServerError = require('../utils/servererror')
const {sendOtp, sendForgotPasswordOtp} = require('../email/email')
const {generateAccessToken,generateRefreshToken} = require('../utils/token')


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

    login = async ({email,password}) => {
        //1.Check if user exist or not in Database. If not, show error
        const user = await User.findOne({
            email: email
        })
        if (!user) {
            throw new ServerError("User does not exist",404)
        }
        //2. pasword match
        const passwordMatch = bcrypt.compareSync( password, user?.password )
        if(!passwordMatch){
            throw new ServerError("Email or Password do not match",401)
        }
    
        // 3.Generate token
        const tokenPayload = {id: user._id}
        console.log(tokenPayload)
        const accessToken = generateAccessToken(tokenPayload)
        const refreshToken = generateRefreshToken(tokenPayload)
        await RefreshToken.create({
            token: refreshToken,
            user: user._id,
            expiredAt: getRefreshTokenExpiry()
        })
        
        return {accessToken, refreshToken}
    } 
    
    resendVerificationToken = async (userId) => {
        const user = User.findById(userId)
        if(!user){
            throw new ServerError("User does not exist",403)
        }
        if(user.isVerified === true){
            throw new ServerError("User already Verified",400)
        }
        // 3.Invalidate all previous OTPs and delete
        await Otp.deleteMany({user: userId, type: OTP_TYPES.EMAIL_VERIFICATION, invokedAt: null})
        
        //4.Generate OTP and save new OTP
        const otp = generateOtp();
        Otp.create({
            otp: otp,
            user: userId,
            type: OTP_TYPES.EMAIL_VERIFICATION,
            expiredAt: getOtpExpiry(10),
        });
        await sendOtp(user.email, otp);
        
        // 5.return message with Verification OTP resent successfully
        return {message: "Verification OTP sent successfully"}
    }

    forgotPassword = async (email) => {
        // 1.check user by email and if not show error
        const user = findOne({ email })
        if(!user){
            throw new ServerError("No account found with this email", 404)
        }
        // 2.Generate otp and store it in database
        const otp = generateOtp();
        await Otp.create({
            otp,
            user: user._id,
            type: OTP_TYPES.FORGOT_PASSWORD,
            expiredAt: getOtpExpiry(10)
        })
        // 3.send forgotpassword OTP
        await sendForgotPasswordOtp(user.email, otp);

        return { message: "Password reset OTP sent "}
    }

    resetPassword = async ({ email, otp, newPassword }) => {
        //1.Find user
        const user = await User.findOne({email: email})
        if (!user) {
            throw new ServerError("User with this email not found",404)
        }
        // 2.Find Valid otp
        const otpRecord = await Otp.findOne({ user: user._id, otp, type: OTP_TYPES.FORGOT_PASSWORD})
        if(!otpRecord){
            throw new ServerError("No OTP found", 400)
        }
        // 3.check OTP expired
        if(new Date() > otpRecord.expiredAt) {
            throw new ServerError("OTP has expired",400)
        }
        //4.check OTP already used or not
        if(otpRecord.invokedAt){
            throw new ServerError("OTP has already used",400)
        }
        //5.Hash New Password and update User
        const newPasswordHash = bcrypt.hashSync(newPassword,10)
        await User.findByIdAndUpdate(user._id,{password: newPasswordHash})
    
        //  6.Mark otp as used
        await Otp.findByIdAndUpdate(otpRecord._id, {invokedAt: new Date() })
        
        //7.Invalidate all existing previous refreshToken
        await RefreshToken.deleteMany({user: user._id})

        return {message: "Password reset successfully"}
    }
}
const authService = new AuthService();


module.exports = authService