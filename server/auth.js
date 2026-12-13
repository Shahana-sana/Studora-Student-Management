
import express from "express";
import bcrypt from "bcryptjs";
import db from "./database.js";

const router = express.Router();

// User Registration
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password || password.length < 8) {
      return res.status(400).json({
        message: "Enter a valid email and password (minimum 8 characters)."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    db.prepare(
      "INSERT INTO users (email, password) VALUES (?, ?)"
    ).run(email.toLowerCase(), hashedPassword);

    res.json({ message: "Account created successfully!" });
  } catch (error) {
    res.status(400).json({ message: "Email may already be registered." });
  }
});

// User Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = db.prepare(
    "SELECT * FROM users WHERE email = ?"
  ).get(email?.toLowerCase());

  if (!user || !(await bcrypt.compare(password || "", user.password))) {
    return res.status(401).json({
      message: "Invalid email or password."
    });
  }

  res.json({ message: "Login successful!" });
});

export default router;
