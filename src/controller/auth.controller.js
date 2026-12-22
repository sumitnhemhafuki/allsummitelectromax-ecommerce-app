const registerSchema = require('../schema/auth.schema')
const authService = require('../services/auth.service')

class AuthController {
    register = async (req,res,next) => {
        try {
            const payload = req.body;
            registerSchema.parse(payload)   //Checking payload using registerschema and zod 
            const result = await authService.register(payload);
            res.json({
                data: result
            })
        } catch (error) {
            next(error)
        }
    }


}

const authController = new AuthController();

module.exports = authController