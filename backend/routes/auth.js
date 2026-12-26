const express = require("express");
const bcrypt = require("bcryptjs");
const { rateLimit } = require("express-rate-limit");
const { UserModel } = require("../model/UserModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { sendToken, clearToken, requireAuth } = require("../middleware/auth");
const { starterHoldings, defaultWatchlist } = require("../data/stocks");

const router = express.Router();

// Slows down password guessing and fake signups
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  message: { message: "Too many attempts. Please try again in 15 minutes." },
});

const text = (value) => (typeof value === "string" ? value.trim() : "");
const publicUser = (user) => ({ name: user.name, email: user.email });

router.post("/signup", authLimiter, async (req, res) => {
  const name = text(req.body?.name);
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === "string" ? req.body.password : "";

  if (!name || name.length > 60) {
    return res.status(400).json({ message: "Enter your name (up to 60 characters)" });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: "Enter a valid email" });
  }
  // bcrypt only uses the first 72 bytes
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ message: "Password must be 8 to 72 characters" });
  }

  let user;
  try {
    user = await UserModel.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      watchlist: defaultWatchlist,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "This email is already registered" });
    }
    throw err;
  }

  await HoldingsModel.insertMany(
    starterHoldings.map((holding) => ({ ...holding, userId: user._id }))
  );
  sendToken(res, user);
  res.status(201).json(publicUser(user));
});

router.post("/login", authLimiter, async (req, res) => {
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === "string" ? req.body.password : "";

  const user = await UserModel.findOne({ email }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Wrong email or password" });
  }
  sendToken(res, user);
  res.json(publicUser(user));
});

router.post("/logout", (req, res) => {
  clearToken(res);
  res.json({ message: "Logged out" });
});

router.get("/me", requireAuth, (req, res) => res.json(publicUser(req.user)));

module.exports = router;
