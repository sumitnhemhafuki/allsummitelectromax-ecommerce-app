const z = require('zod'); 

const registerSchema = z.object({
    name: z.string().min(3,"Name is required"),
    email: z.string().email("Invalid Email address"),
    password: z.string().min(8,"Password must be 8 characters")
});

const loginSchema = z.object({
    email: z.string().email(3,"Please provide valid Email"),
    password: z.string().min(8,"Password must be 8 characters")
})
const resetSchema = z.object({
    email: z.string().email(3,"Please provide valid Email"),
    otp: z.number({required_error : "OTP is required"}),
    newPassword: z.string().min(8,"Password must be atleast 8 characters")
})

module.exports = {registerSchema, loginSchema, resetSchema }