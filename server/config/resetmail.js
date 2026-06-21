const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();

const sendResetEmail = async (email, link) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,             // e.g., api.astradevelops.in
    port: parseInt(process.env.SMTP_PORT),   // usually 465
    secure: true,                            // true for 465, false for 587
    auth: {
      user: process.env.EMAIL_USER,          // e.g., sthapathiconstraction@api.astradevelops.in
      pass: process.env.EMAIL_PASS           // email account password
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Password Reset - Admin Panel',
    html: `<p>Click the link below to reset your password:</p>
           <a href="${link}">${link}</a>
           <p>This link expires in 15 minutes.</p>`
  };

  await transporter.sendMail(mailOptions);
};

module.exports = { sendResetEmail };
  