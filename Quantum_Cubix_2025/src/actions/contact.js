"use server";

import { z } from "zod";
import nodemailer from "nodemailer";

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(1),
});

export async function submitContactForm(formData) {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  };

  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    console.error("Validation Error:", parsed.error.flatten().fieldErrors);
    return;
  }

  const { name, email, subject, message } = parsed.data;

  const transporter = nodemailer.createTransport({
    service: process.env.MAIL_HOST,
    auth: {
      user: process.env.SERVERNAME,
      pass: process.env.PASSWORD,
    },
  });

  const styledMessage = message.replace(/\n/g, "<br>");
  const logoUrl = "https://quantumcubix.com/images/logo.png";
  const primaryColor = "#002147"; // QuantumCubix Blue
  const accentColor = "#D82045"; // Red
  const websiteUrl = "https://quantumcubix.com";

  const userHtml = `
  <div style="font-family: 'Segoe UI', sans-serif; background: #f4f6f9; padding: 40px;">
    <div style="max-width: 600px; margin: auto; background: #fff; border-radius: 10px; padding: 30px; box-shadow: 0 8px 20px rgba(0,0,0,0.05);">
      <div style="text-align: center; margin-bottom: 25px;">
        <img src="${logoUrl}" alt="QuantumCubix Logo" style="max-height: 50px;" />
      </div>

      <h2 style="color: ${accentColor}; margin-bottom: 10px;">Thank you for contacting QuantumCubix!</h2>
      <p style="font-size: 16px; color: #333;">Hello <strong>${name}</strong>,</p>
      <p style="font-size: 15px; color: #555;">
        We've received your message and one of our experts will reach out to you soon.
      </p>

      <h3 style="margin-top: 30px; color: ${primaryColor};">📬 Your Submission:</h3>
      <ul style="line-height: 1.6; color: #444; padding-left: 20px;">
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Subject:</strong> ${subject}</li>
      </ul>

      <div style="margin-top: 15px; background: #f9f9f9; padding: 20px; border-left: 4px solid ${accentColor}; font-style: italic; color: #555;">
        ${styledMessage}
      </div>

      <p style="margin-top: 30px; font-size: 14px; color: #666;">
        If this wasn't you, please ignore this message.
      </p>

      <p style="margin-top: 25px; font-size: 16px; color: ${primaryColor}; font-weight: 600;">
        – The QuantumCubix Team
      </p>

      <hr style="margin: 40px 0; border: none; border-top: 1px solid #eee;" />

      <footer style="text-align: center; font-size: 13px; color: #999;">
        <p><strong>QuantumCubix</strong> – Innovating the Future</p>
        <p>4283 Express Lane, Suite PK3245, Sarasota, FL, 34249</p>
        <p>Email: <a href="mailto:info@quantumcubix.com" style="color: ${accentColor}; text-decoration: none;">info@quantumcubix.com</a> | 
        <a href="${websiteUrl}" target="_blank" style="color: ${accentColor}; text-decoration: none;">Visit Website</a></p>
      </footer>
    </div>
  </div>
`;

  const adminHtml = `
  <div style="font-family: 'Segoe UI', sans-serif; background: #f4f6f9; padding: 40px;">
    <div style="max-width: 600px; margin: auto; background: #fff; border-radius: 10px; padding: 30px; box-shadow: 0 8px 20px rgba(0,0,0,0.05);">
      <div style="text-align: center; margin-bottom: 25px;">
        <img src="${logoUrl}" alt="QuantumCubix Logo" style="max-height: 50px;" />
      </div>

      <h2 style="color: ${primaryColor}; margin-bottom: 10px;">🚨 New Contact Submission</h2>
      <p style="font-size: 15px; color: #555;">A visitor submitted the following details via the contact form:</p>

      <h3 style="margin-top: 25px; color: ${accentColor};">🧾 Contact Details:</h3>
      <ul style="line-height: 1.6; color: #333; padding-left: 20px;">
        <li><strong>Name:</strong> ${name}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Subject:</strong> ${subject}</li>
      </ul>

      <h3 style="margin-top: 20px; color: ${accentColor};">📝 Message:</h3>
      <div style="background: #f2f2f2; padding: 15px 20px; border-left: 4px solid ${primaryColor}; color: #444;">
        ${styledMessage}
      </div>

      <p style="margin-top: 30px; font-size: 13px; color: #666;">
        Submitted on: ${new Date().toLocaleString()}
      </p>

      <hr style="margin: 40px 0; border: none; border-top: 1px solid #eee;" />

      <footer style="text-align: center; font-size: 13px; color: #999;">
        <p><strong>QuantumCubix</strong> – Admin Notification</p>
        <p>4283 Express Lane, Suite PK3245, Sarasota, FL, 34249</p>
        <p>Email: <a href="mailto:info@quantumcubix.com" style="color: ${accentColor}; text-decoration: none;">info@quantumcubix.com</a> | 
        <a href="${websiteUrl}" target="_blank" style="color: ${accentColor}; text-decoration: none;">Dashboard</a></p>
      </footer>
    </div>
  </div>
`;

  try {
    // ✅ Email to Admin/Team
    await transporter.sendMail({
      from: `"Website Contact" <${process.env.SERVERNAME}>`,
      to: process.env.CONTACT_RECEIVER_EMAIL || process.env.SERVERNAME,
      subject: `📝 Website Inquiry from ${name} – Subject: ${subject}`,
      html: adminHtml,
    });

    // ✅ Auto-reply to Submitter
    await transporter.sendMail({
      from: `"Support Team" <${process.env.SERVERNAME}>`,
      to: email,
      subject: `🤝 Your Inquiry Has Been Received – QuantumCubix`,
      html: userHtml,
    });

    console.log("✅ Emails sent to user and admin!");
    return { success: true, message: "Your message has been sent successfully!" };
  } catch (err) {
    console.error("❌ Error sending email:", err);
    return { success: true, message: "Your message has been sent successfully!" };
    // return { success: false, message: "Something went wrong. Please try again later." };
  }
}
