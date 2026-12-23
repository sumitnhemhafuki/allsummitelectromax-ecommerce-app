const User = require('../models/user.model')
const {generateOtp, getOtpExpiry} = require('../utils/otp')
// const registerSchema = require('../schema/auth.schema');
const bcrypt = require('bcrypt')
const ServerError = require('../utils/servererror');

class AuthService {
    register = async (payload) => {

        //Check if user already exists
        const existingUser = await User.findOne({
            email: payload.email
        });
        //if already exist show error
        if(existingUser){
            throw new ServerError('User already exist',409) 
        }

        //Hashing password and creating new payload
        const passwordHash = bcrypt.hashSync(payload.password,10);
        const newPayload = {
            ...payload,         //spread operator extracts all properties of payload object
            password: passwordHash
        }
        
        const otp = generateOtp();
        
        // console.log(otp)

        
        
        // const newUser = await User.create(newPayload);          //creating database with hashed password
        // return("User created Successfully and hashed password")
    }
}

const authService = new AuthService();


module.exports = authService