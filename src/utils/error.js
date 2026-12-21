const { ZodError } = require('zod');    //Zod is used to validate email,password to register

const errorHandler = (err,req,res,next) =>{
    console.log('Error ==>', err);
    if (err instanceof ZodError ) {
        return res.status(400).json({
            success: false,
            message: "Data Validation failed",
            error: err.issues
        })
    }

    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
};

module.exports = errorHandler