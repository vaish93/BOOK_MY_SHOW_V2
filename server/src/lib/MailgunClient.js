const formData = require('form-data');
const Mailgun = require('mailgun.js');
const mailgun = new Mailgun(formData);
const mg = mailgun.client({ username: 'api', key: process.env.MAILGUN_API_KEY || 'MAILGUN_API_KEY' });

class MailgunClient {
    static async sendEmail(email,subject,text) {
        try {
            const data = await mg.messages.create("sandbox3454e97223714996b4b38dfdec2ac570.mailgun.org", {
                from: "Mailgun Sandbox <postmaster@sandbox3454e97223714996b4b38dfdec2ac570.mailgun.org>",
                to: [email],
                subject: subject,
                html: text
            });

            console.log(data); // logs response data
        } catch (error) {
            console.error("Mailgun Error:", {
        message: error.message,
        status: error.status,
        details: error.details
    });
        }
    }
}

module.exports = MailgunClient