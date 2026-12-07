const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { loginLimiter } = require("../middleware/rateLimit");
const { logAction } = require("../services/auditService");

const router = express.Router();

router.post("/login", loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: "email and password are required" });
    }
    const normalizedEmail = email.toLowerCase();

    const user = await User.findOne({ email: normalizedEmail, isActive: true });
    if (!user) {
      await logAction({
        action: "LOGIN",
        actorId: normalizedEmail,
        actorRole: "UNKNOWN",
        targetEntity: "User",
        targetId: null,
        previousSnapshot: null,
        newSnapshot: { outcome: "FAILED", reason: "no such active user" },
      });
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const matches = await bcrypt.compare(password, user.passwordHash);
    if (!matches) {
      await logAction({
        action: "LOGIN",
        actorId: user._id.toString(),
        actorRole: user.role,
        targetEntity: "User",
        targetId: user._id.toString(),
        previousSnapshot: null,
        newSnapshot: { outcome: "FAILED", reason: "wrong password" },
      });
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id.toString(), role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "8h" }
    );

    await logAction({
      action: "LOGIN",
      actorId: user._id.toString(),
      actorRole: user.role,
      targetEntity: "User",
      targetId: user._id.toString(),
      previousSnapshot: null,
      newSnapshot: { outcome: "SUCCESS" },
    });

    res.json({
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("POST /auth/login failed:", err.message);
    res.status(500).json({ error: "Login failed" });
  }
});

module.exports = router;
