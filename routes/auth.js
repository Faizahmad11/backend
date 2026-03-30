import express from "express";
import signupRouter from "./signup.js";
import socialLoginRouter from "./social-login.js";


const router = express.Router();

router.use("/signup", signupRouter);           // POST /api/auth/signup
router.use("/social-login", socialLoginRouter); // POST /api/auth/social-login

export default router;