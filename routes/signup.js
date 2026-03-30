import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    let { name, email, username, password, phone, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email & password required" });
    }

    email = email.toLowerCase().trim();
    username = username?.trim() || `user${Date.now()}`;
    phone = phone?.trim() || "0000000000";

    // Only email check
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "User already exists" });

    // Create user
    const user = await User.create({
      name,
      email,
      username,
      phone,
      password,
      role,
      provider: "local",
    });

    // JWT
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || "devsecret",
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    res.status(201).json({ message: "Signup successful", user, token });
  } catch (err) {
    console.error("SIGNUP ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});

export default router;