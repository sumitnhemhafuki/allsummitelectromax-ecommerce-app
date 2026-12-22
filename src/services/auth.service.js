const User = require('../models/user.model')
const registerSchema = require('../schema/auth.schema');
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

        //
        console.log(User.email)
        const newUser = await User.create(payload);
        return("User created Successfully",newUser);
    }
}

const authService = new AuthService();


module.exports = authService