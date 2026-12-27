const { registerSchema,loginSchema,resetSchema }= require('../schema/auth.schema')
const authService = require('../services/auth.service')
const ServerError = require('../utils/servererror')

class AuthController {
    register = async (req,res,next) => {
        try {
            const payload = req.body;
            registerSchema.parse(payload)   //Checking payload using registerschema and zod 
            const result = await authService.register(payload);
            res.status(200).json({
                data: result
            })
        } catch (error) {
            next(error)
        }
    }

    verifyUser = async (req,res,next) => {
     try {
        const { otp, userId } = req.body
        if(!userId){
           throw new ServerError("Please provide userId", 400)
        }
        if(!otp){
           throw new ServerError("Please provide OTP", 400)
        }
        const result = await authService.verifyUser(otp, userId)
        res.status(200).json({
            data: result
        })
     } catch (error) {
        next(error)
     }   
    }

    resendVerificationToken = async (req,res,next) => {
        try{
            const { userId }= req
            const result = authService.resendVerificationToken(userId)
            res.json({
                data: result
            })
        }
        catch(error){
            next(error)
        }
    }

    login = async (req,res,next) => {
        try{
            const payload = req.body;
            loginSchema.parse(payload)
            const result = await authService.login(payload)
            res.status(200).json({
            data: result
            })
        }catch(error){
            next(error)
        }
    }

    forgotPassword = async(req,res,next) => {
        try{
            const { email } = req.body
            if(!email) {
                throw new ServerError("Please provide Email address", 402) 
            }
            const result = await authService.forgotPassword(email)
            res.status(200).json({
                data: result
            })
        }
        catch(error){
            next(error)
        }
    }
    
    resetPassword = async (req,res,next) => {
        try{
            const payload = req.body
            resetSchema.parse(payload)
            const result =  await authService.resetPassword(payload);
            res.status(200).json({
                data: result
            })
        }
        catch(error){
            next(error)
        }
    }


}

const authController = new AuthController();

module.exports = authController