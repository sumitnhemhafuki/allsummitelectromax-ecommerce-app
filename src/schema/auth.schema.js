const z = require('zod'); 

const registerSchema = z.object({
    name: z.string().min(3,"Name is required"),
    email: z.string().email("Invalid Email address")
});

module.exports = registerSchema