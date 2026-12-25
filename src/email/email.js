const path = require('path')
const pug = require('pug')
const { client, sender } = require('../config/mailtrap')

const renderTemplate = (templateName, locals) => {
  const templatePath = path.join(__dirname, "templates", `${templateName}.pug`);
  return pug.renderFile(templatePath, locals)
}

const sendOtp = async (toEmail, otp) => {
  const html = renderTemplate("sendOtp", { otp })    //{otp}==>{otp: otp} -> Shorthand object syntax
  await client.send({
    from: sender,
    to: [{email: toEmail}], //arraywithobject because Mailtrap support sending email to multiple receipents
    subject: "Your Email OTP Verification",
    html: html,
    category: "OTP",
  })
}

module.exports = sendOtp

// sendOtp("ram",123546)


// const renderTemplate = (templateName,otp) => {
//   const templatePath = path.join(__dirname,"templates",`${templateName}.pug`)
//   return pug.renderFile(templatePath,otp)
// }


// const html = renderTemplate("forgotPassword",{ otp: 123456 })
// console.log(html)



