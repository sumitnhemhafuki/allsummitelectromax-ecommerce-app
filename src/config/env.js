const {config} = require('dotenv')
config();

const environment = {
    port:process.env.PORT,
    dbUrl: process.env.DB_URL
}

module.exports = environment