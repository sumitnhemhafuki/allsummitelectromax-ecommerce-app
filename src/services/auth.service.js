const registerSchema = require('../schema/auth.schema')

class AuthService {
    register = (payload) => {
        registerSchema.parse(payload)
        return payload;
    }
}

const authService = new AuthService();


module.exports = authService