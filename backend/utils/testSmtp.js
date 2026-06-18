/**
 * testSmtp.js — Command line utility to verify SMTP credentials and test email sending.
 *
 * Usage:
 *   node utils/testSmtp.js <recipient-email>
 *
 * Example:
 *   node utils/testSmtp.js student@gmail.com
 */

const path = require('path');
// Load environment variables from backend/.env explicitly
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const nodemailer = require('nodemailer');

const main = async () => {
  const recipient = process.argv[2];

  if (!recipient) {
    console.error('\x1b[31mError: Recipient email is required.\x1b[0m');
    console.log('\nUsage:');
    console.log('  node utils/testSmtp.js <recipient-email>');
    process.exit(1);
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = parseInt(process.env.SMTP_PORT, 10);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const fromEmail = process.env.FROM_EMAIL || '"KBT-Connect Test" <noreply@kbtconnect.com>';

  console.log('\n=== SMTP Configuration Verification ===');
  console.log(`SMTP_HOST: ${smtpHost || '(not set)'}`);
  console.log(`SMTP_PORT: ${smtpPort || '(not set)'}`);
  console.log(`SMTP_USER: ${smtpUser ? smtpUser.replace(/(.{3})(.*)(@.*)/, '$1***$3') : '(not set)'}`);
  console.log(`SMTP_PASS: ${smtpPass ? '********' : '(not set)'}`);
  console.log(`FROM_EMAIL: ${fromEmail}`);
  console.log('=======================================\n');

  if (!smtpHost || !smtpUser || !smtpPass) {
    console.log('\x1b[33mWarning: SMTP configuration is incomplete in backend/.env.\x1b[0m');
    console.log('Falling back to Nodemailer Ethereal testing service...\n');
  }

  let transporter;

  try {
    if (smtpHost && smtpUser) {
      const port = smtpPort || 587;
      console.log(`Creating SMTP transport for ${smtpHost}:${port}...`);
      transporter = nodemailer.createTransport({
        host: smtpHost,
        port: port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        tls: {
          rejectUnauthorized: false,
        },
        connectionTimeout: 10000,
      });
    } else {
      console.log('Creating Ethereal test account...');
      const testAccount = await nodemailer.createTestAccount();
      console.log(`Ethereal User: ${testAccount.user}`);
      console.log(`Ethereal Pass: ${testAccount.pass}\n`);
      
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

    console.log('Verifying connection config...');
    await transporter.verify();
    console.log('\x1b[32m✔ SMTP connection verified successfully!\x1b[0m\n');

    console.log(`Sending test HTML email to ${recipient}...`);
    const mailOptions = {
      from: fromEmail,
      to: recipient,
      subject: 'KBT-Connect SMTP Verification Test',
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; padding: 20px; border-radius: 8px;">
          <h2 style="color: #0066FF; text-align: center;">KBT-Connect SMTP Connection Test</h2>
          <p>Hello,</p>
          <p>This is a test email sent from KBT-Connect to verify that your email SMTP configuration is correctly set up for production/deployment.</p>
          <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #0066FF; margin: 20px 0;">
            <strong>Test Details:</strong>
            <ul style="margin: 5px 0 0 0; padding-left: 20px;">
              <li><strong>Time:</strong> ${new Date().toLocaleString()}</li>
              <li><strong>SMTP Host:</strong> ${smtpHost || 'smtp.ethereal.email (Ethereal Fallback)'}</li>
              <li><strong>Sender:</strong> ${fromEmail}</li>
            </ul>
          </div>
          <p style="color: #28a745; font-weight: bold; text-align: center;">✔ If you are reading this email in your inbox, your SMTP integration works perfectly and is ready for deployment!</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 25px 0;" />
          <p style="font-size: 12px; color: #777; text-align: center;">KBT-Connect Placement Management System</p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`\x1b[32m✔ Email sent successfully!\x1b[0m`);
    console.log(`Message ID: ${info.messageId}`);

    if (info.messageId && (!smtpHost || !smtpUser)) {
      console.log(`\n\x1b[36mEthereal Preview URL:\x1b[0m ${nodemailer.getTestMessageUrl(info)}`);
    }

    console.log('\nTest completed successfully.\n');
  } catch (error) {
    console.error('\n\x1b[31m✖ Error occurred during SMTP verification:\x1b[0m');
    console.error(error);
    console.log('\nTroubleshooting Tips:');
    console.log('1. Verify host and port match your provider settings.');
    console.log('2. If using Gmail, make sure App Passwords are used rather than your standard login password.');
    console.log('3. Ensure ports 587 or 465 are not blocked on your local network/firewall.');
    console.log('4. Ensure the FROM_EMAIL address matches the verified sender restrictions of your provider.\n');
  }
};

main();
