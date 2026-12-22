const z = require('zod'); 

const registerSchema = z.object({
    name: z.string().min(3,"Name is required"),
    email: z.string().email("Invalid Email address"),
    password: z.string().min(8,"Password must be 8 characters")
});

module.exports = registerSchema