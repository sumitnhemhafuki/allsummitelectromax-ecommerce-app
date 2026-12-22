const { ZodError, success } = require('zod');    //Zod is used to validate email,password to register
const ServerError = require('../utils/servererror')

const errorHandler = (err,req,res,next) =>{
    console.log('Error ==>', err);
    if (err instanceof ZodError ) {
        return res.status(400).json({
            success: false,
            message: "Data Validation failed",
            error: err.issues
        });
    }

    if (err instanceof ServerError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message
        });
    }



    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
};

module.exports = errorHandler