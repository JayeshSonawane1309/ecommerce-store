const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// ===== Register Page =====
router.get("/register", (req, res) => {
  res.render("register");
});

// ===== Register =====
router.post("/register", async (req, res) => {
  const {email, password} = req.body;

  const existing = await User.findOne({
    email,
  });

  if (existing) {
    return res.send("User already exists");
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await User.create({
    email,
    password: hash,
  });

  req.session.user = user;

  res.redirect("/");
});

// ===== Login Page =====
router.get("/login", (req, res) => {
  res.render("login");
});

// ===== Login =====
router.post("/login", async (req, res) => {
  const {email, password} = req.body;

  const user = await User.findOne({
    email,
  });

  if (!user) {
    return res.send("Invalid email");
  }

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    return res.send("Invalid password");
  }

  req.session.user = user;

  res.redirect("/");
});

// ===== Logout =====
router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

module.exports = router;
