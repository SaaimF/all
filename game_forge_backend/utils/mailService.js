const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
      port: process.env.MAIL_PORT,
      secure: false,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
});

async function sendMail(to, subject, html) {
  try {
    await transporter.sendMail({
      from: `"GameForge" <${process.env.ADMIN_EMAIL}>`,
      to,
      subject,
      html,
    });    
  } catch (err) {
    console.error("❌ Email sending failed:", err);
  }
}

module.exports = sendMail;