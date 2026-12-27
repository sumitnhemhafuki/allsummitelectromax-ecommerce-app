// const {config} = require('dotenv')
// config();

const express = require('express');
const environment = require('./src/config/env')
const allRoutes = require('./src/routes/index')
const json = require('body-parser/json');
const errorHandler = require('./src/utils/error');
const connectDb = require('./src/config/db')

// console.log(environment)
const app = express();

connectDb();

app.use(json())

app.use('/api', allRoutes)



app.use(errorHandler)




app.listen(environment.port,(err) => {
    if(err){
        console.log("Error connecting server")
    }
    console.log(`Server is running on port ${environment.port}`);
});