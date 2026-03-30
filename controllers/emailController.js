import nodemailer from 'nodemailer';

// Create transporter - using Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendEmail = async (req, res, next) => {
  try {
    const { email, message } = req.body;

    // Validate required fields
    if (!email || !message) {
      return res.status(400).json({ message: 'Please provide email and message' });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email' });
    }

    // Email content
    const mailOptions = {
      from: email,
      to: process.env.SUPPORT_EMAIL,
      subject: 'StaySpace Support Request',
      html: `
        <h2>New Support Request</h2>
        <p><strong>From:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({
      message: 'Email sent successfully',
    });
  } catch (error) {
    console.error('Email error:', error);
    next(error);
  }
};
