const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/UserModel");

const COOKIE_NAME = "token";
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

const cookieOptions = {
  httpOnly: true, // JavaScript in the browser cannot read the token
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};

const sendToken = (res, user) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.cookie(COOKIE_NAME, token, { ...cookieOptions, maxAge: WEEK_MS });
};

const clearToken = (res) => res.clearCookie(COOKIE_NAME, cookieOptions);

const requireAuth = async (req, res, next) => {
  let userId;
  try {
    userId = jwt.verify(req.cookies[COOKIE_NAME], process.env.JWT_SECRET).id;
  } catch {
    return res.status(401).json({ message: "Please log in" });
  }
  req.user = await UserModel.findById(userId);
  if (!req.user) return res.status(401).json({ message: "Please log in" });
  next();
};

module.exports = { sendToken, clearToken, requireAuth };
