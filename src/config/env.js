const {config} = require('dotenv')
config();

const environment = {
    port: process.env.PORT,
    dbUrl: process.env.DB_URL,
    mailtrapToken: process.env.MAILTRAP_TOKEN,
    mailtrapSandboxId: process.env.MAILTRAP_SANDBOX_ID,
    mailFromEmail: process.env.MAIL_FROM_EMAIL,
    mailFromName: process.env.MAIL_FROM_NAME,
    accessTokenSecret: process.env.ACCESS_TOKEN_SECRET,
    refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET,
    accessTokenExpiry: process.env.ACCESS_TOKEN_EXPIRY,
    refreshTokenExpiry: process.env.REFRESH_TOKEN_EXPIRY
}

module.exports = environment