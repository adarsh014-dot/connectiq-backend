import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import protect from "../middleware/auth.js";

const router = express.Router();

const SALT_ROUNDS = 10;
const TOKEN_DAYS = 7;

function makeToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: `${TOKEN_DAYS}d`,
  });
}

// POST /api/auth/signup
router.post("/signup", async (req, res) => {
  try {
    const { name, username, email, password } = req.body || {};

    if (!name || !username || !email || !password) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const cleanUsername = String(username).trim().toLowerCase();
    const cleanEmail = String(email).trim().toLowerCase();

    const exists = await User.findOne({
      $or: [{ email: cleanEmail }, { username: cleanUsername }],
    });
    if (exists) {
      const field = exists.email === cleanEmail ? "Email" : "Username";
      return res.status(409).json({ message: `${field} is already in use` });
    }

    // Hash the password before saving. Two users with the same password get different hashes.
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({
      name: String(name).trim(),
      username: cleanUsername,
      email: cleanEmail,
      password: hash,
    });

    res.status(201).json({ user: user.toPublic(), token: makeToken(user) });
  } catch (error) {
    if (error.name === "ValidationError") {
      const first = Object.values(error.errors)[0];
      return res.status(400).json({ message: first.message });
    }
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email or username is already in use" });
    }
    console.error("Signup error:", error.message);
    res.status(500).json({ message: "Signup failed. Try again." });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // password has select: false, so ask for it here.
    const user = await User.findOne({ email: String(email).trim().toLowerCase() }).select("+password");

    // Same message for wrong email and wrong password, so we do not reveal which emails exist.
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.status(200).json({ user: user.toPublic(), token: makeToken(user) });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ message: "Login failed. Try again." });
  }
});

// GET /api/auth/me — needs a valid token
router.get("/me", protect, (req, res) => {
  res.status(200).json({ user: req.user.toPublic() });
});

export default router;
