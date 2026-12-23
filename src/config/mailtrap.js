const { MailtrapClient } = require('mailtrap')
const env = require('./env')

const client = new MailtrapClient({
    token: env.mailtrapToken,
    sandbox: true,
    sandboxId: env.mailtrapSandboxId
});

const sender = {
  email: env.mailFromEmail,
  name: env.mailFromName
};

module.exports = { client, sender };