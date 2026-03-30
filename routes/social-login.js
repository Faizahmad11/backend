import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const router = express.Router();

// POST /api/auth/social-login
router.post("/", async (req, res) => {
  try {
    const { name, email, role, provider } = req.body;

    if (!name || !email || !role || !provider)
      return res.status(400).json({ message: "Missing required fields" });

    // check if user already exists
    let user = await User.findOne({ email });

    if (!user) {
      // generate a random password for Mongoose validation
      const randomPassword = Math.random().toString(36).slice(-8);
      const hashedPassword = await bcrypt.hash(randomPassword, 10);

      // create new user
      user = new User({
        name,
        email,
        role,
        provider,
        password: hashedPassword, // required field satisfies Mongoose
        isVerified: true,
      });
      await user.save();
    } else if (user.role !== role) {
      // update role if changed
      user.role = role;
      await user.save();
    }

    // create JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });

    res.status(200).json({ message: "Google login successful", user, token });
  } catch (err) {
    console.error("Social login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;