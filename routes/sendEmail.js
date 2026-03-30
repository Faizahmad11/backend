import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

router.post("/", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email required" });

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"${process.env.BRAND_NAME}" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Welcome to ${process.env.BRAND_NAME}`,
      html: `<h2>Welcome to ${process.env.BRAND_NAME}</h2><p>We are excited to have you!</p>`,
    });

    res.json({ message: "Email sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Email failed" });
  }
});

export default router;
