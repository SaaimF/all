const nodemailer = require("nodemailer");
const Joi = require("joi");

// Validation schema
const supportSchema = Joi.object({
  email: Joi.string().email().required(),
  message: Joi.string().min(5).required(),
});

// Email sender
exports.sendSupportMessage = async (req, res) => {
  const { error } = supportSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  const { email, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: process.env.MAIL_PORT,
      secure: false,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const mailOptions = {
      from: `<${email}>`,
      to: process.env.SUPPORT_EMAIL, // set this in your .env
      subject: `Support Request from ${email}`,
      html: `
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: "Your message has been sent to support." });
  } catch (err) {
    console.error("Support message error:", err);
    res.status(500).json({ message: "Failed to send message", error: err.message });
  }
};
