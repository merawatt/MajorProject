const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // Your Gmail address
    pass: process.env.EMAIL_PASS  // The App Password
  }
});

/**
 * Send an email
 * @param {Object} options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.text - Plain text
 * @param {string} options.html - HTML content
 * @param {Array} options.attachments - Attachments (optional)
 */
async function sendEmail({ to, subject, text, html, attachments }) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    text,
    html,
    attachments
  };

  await transporter.sendMail(mailOptions);
}

module.exports = sendEmail;
