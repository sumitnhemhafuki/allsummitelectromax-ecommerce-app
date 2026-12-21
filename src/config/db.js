const mongoose = require('mongoose')
const environment = require('./env')

const connectToDb = async () => {
    try {
       await mongoose.connect(environment.dbUrl)
       console.log("MongoDB Connected")
    } catch (error) {
        console.log("Error connecting MongoDB Database")
    }
}

module.exports = connectToDb