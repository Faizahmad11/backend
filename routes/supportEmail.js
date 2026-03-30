import express from "express";
import nodemailer from "nodemailer";
import validator from "validator";

const router = express.Router();

// POST /api/support-email
router.post("/", async (req, res) => {
  try {
    const { email, message } = req.body;

    // Validate email & message
    if (!email || !validator.isEmail(email)) {
      return res.status(400).json({ message: "A valid email is required" });
    }
    if (!message || message.trim().length === 0) {
      return res.status(400).json({ message: "Message cannot be empty" });
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // Gmail App Password
      },
    });

    // Define mail content
    const mailOptions = {
      from: `"${process.env.BRAND_NAME || "StaySpace"}" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Support Request Received - ${process.env.BRAND_NAME || "StaySpace"}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333;">
          <h2 style="color: #0077cc;">Thank you for contacting ${process.env.BRAND_NAME || "StaySpace"}!</h2>
          <p>Hi there! We received your message:</p>
          <blockquote style="border-left: 4px solid #0077cc; padding-left: 10px;">${message}</blockquote>
          <p>Our team will reach out to you shortly.</p>
          <p>Contact Info:</p>
          <ul>
            <li>Email: ${process.env.EMAIL_USER}</li>
            <li>Phone: ${process.env.CONTACT_PHONE || "+92 327 5500115"}</li>
            <li>Website: <a href="${process.env.WEBSITE_URL}" target="_blank">${process.env.WEBSITE_URL}</a></li>
          </ul>
          <p>— The ${process.env.BRAND_NAME || "StaySpace"} Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: "Email sent successfully" });

  } catch (error) {
    console.error("EMAIL ERROR 👉", error);
    res.status(500).json({ message: "Failed to send email. Please try again later." });
  }
});

export default router;
