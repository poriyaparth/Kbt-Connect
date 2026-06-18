const nodemailer = require('nodemailer');

/**
 * sendEmail — Reusable utility to send an email using Nodemailer
 *
 * @param {Object} options
 * @param {string} options.to - Recipient email address
 * @param {string} options.subject - Email subject
 * @param {string} options.html - HTML string containing the email body
 */
const sendEmail = async (options) => {
  try {
    let transporter;

    // Check if real SMTP config exists in .env
    if (process.env.SMTP_HOST && process.env.SMTP_USER) {
      const port = parseInt(process.env.SMTP_PORT, 10) || 587;
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: port,
        secure: port === 465, // true for 465 (SSL), false for other ports (TLS/STARTTLS)
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
        tls: {
          // Do not fail on invalid certificates (helpful for some self-signed mail servers and hosting networks)
          rejectUnauthorized: false,
        },
        connectionTimeout: 10000, // 10 seconds timeout
      });
    } else {
      // Fallback: Generate a test account on Ethereal automatically
      console.log('No SMTP config found. Generating Ethereal test account...');
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
    }

    const mailOptions = {
      from: process.env.FROM_EMAIL || '"KBT-Connect" <noreply@kbtconnect.com>',
      to: options.to,
      subject: options.subject,
      html: options.html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`Email sent: ${info.messageId}`);

    // If using Ethereal, log the preview URL so the developer can see the email
    if (info.messageId && !process.env.SMTP_HOST) {
      console.log(`Preview URL: ${nodemailer.getTestMessageUrl(info)}`);
    }

    return info;
  } catch (error) {
    console.error(`Error sending email: ${error.message}`);
    // Don't throw the error. If email fails, we still want the registration to succeed.
  }
};

module.exports = sendEmail;
