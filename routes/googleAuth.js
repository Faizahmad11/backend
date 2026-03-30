import express from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// Step 1: Redirect to Google for authentication
router.get(
  "/",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Step 2: Google OAuth callback
router.get(
  "/callback",
  passport.authenticate("google", { failureRedirect: `${process.env.FRONTEND_URL}/signin` }),
  async (req, res) => {
    try {
      const googleUser = req.user; // Provided by Passport

      // Check if user exists
      let user = await User.findOne({ email: googleUser.email });

      if (!user) {
        // New user, create account
        user = await User.create({
          name: googleUser.displayName,
          email: googleUser.email,
          role: "tenant", // default role or you can send role from frontend
          provider: "google",
          isVerified: true,
        });
      }

      // Generate JWT for frontend
      const token = jwt.sign(
        { id: user._id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
      );

      // Redirect to frontend with token
      res.redirect(`${process.env.FRONTEND_URL}/?token=${token}`);
    } catch (err) {
      console.error("Google OAuth callback error:", err);
      res.redirect(`${process.env.FRONTEND_URL}/signin?error=oauth_failed`);
    }
  }
);

export default router;