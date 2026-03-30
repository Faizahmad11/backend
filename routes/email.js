import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

router.post("/send-email", async (req, res) => {
  try {
    const { email, name } = req.body;

    if (!email || !name) {
      return res.status(400).json({ message: "Name and Email are required" });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS, // 16-char Gmail App Password
      },
    });

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h2 style="color: #2E86DE;">Assalamu Alaikum ${name},</h2>
        <p>Welcome to <strong>StaySpace</strong>! 🎉</p>
        <p>We’re thrilled to have you on board. As a valued member, you’ll get the latest updates, tips, and exclusive content right in your inbox.</p>
        <p>Feel free to reply to this email if you have any questions. Our support team is always here to help you!</p>
        <p style="margin-top: 20px;">Warm regards,<br><strong>The StaySpace Team</strong></p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
        <small>You’re receiving this email because you subscribed to StaySpace. If this wasn’t you, please ignore this message.</small>
      </div>
    `;

    await transporter.sendMail({
      from: `"StaySpace Team" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Welcome to StaySpace, ${name}! 🚀`,
      html: htmlContent,
    });

    res.json({ message: "Email sent successfully" });

  } catch (error) {
    console.error("EMAIL ERROR:", error);
    res.status(500).json({ message: "Email failed to send" });
  }
});

export default router;