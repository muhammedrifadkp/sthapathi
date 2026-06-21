const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();

const mailhandler = async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT),
      secure: true, // true for port 465
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: `"${name}" <${process.env.EMAIL_USER}>`,
      replyTo: email, // reply goes back to the sender
      // ✅ FIX: process.env.EMAIL does not exist — use EMAIL_USER as the recipient
      to: process.env.EMAIL_USER,
      subject: `Contact Form: ${subject || 'No Subject'}`,
      html: `
        <h3>New Contact Message</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong><br/> ${message}</p>
      `
    };

    await transporter.sendMail(mailOptions);
    res.status(200).send({ success: true });
  } catch (err) {
    console.error('Email sending failed:', err);
    res.status(500).send({ success: false, error: err.message });
  }
};

module.exports = mailhandler;
