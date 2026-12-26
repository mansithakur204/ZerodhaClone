const express = require("express");
const { UserModel } = require("../model/UserModel");
const { TicketsModel } = require("../model/TicketsModel");
const { stockExists } = require("../utils/market");

const router = express.Router();

const MAX_TRANSFER = 1000000;

const fundsOf = ({ balance, openingBalance, payin, payout }) => ({
  balance,
  openingBalance,
  payin,
  payout,
});

const readAmount = (body) => {
  const amount = Number(Number(body?.amount).toFixed(2));
  return amount >= 1 && amount <= MAX_TRANSFER ? amount : null;
};

router.get("/funds", (req, res) => res.json(fundsOf(req.user)));

router.post("/funds/add", async (req, res) => {
  const amount = readAmount(req.body);
  if (!amount) return res.status(400).json({ message: "Enter an amount from ₹1 to ₹10,00,000" });

  const user = await UserModel.findByIdAndUpdate(
    req.user._id,
    { $inc: { balance: amount, payin: amount } },
    { returnDocument: "after" }
  );
  res.json(fundsOf(user));
});

router.post("/funds/withdraw", async (req, res) => {
  const amount = readAmount(req.body);
  if (!amount) return res.status(400).json({ message: "Enter an amount from ₹1 to ₹10,00,000" });

  const user = await UserModel.findOneAndUpdate(
    { _id: req.user._id, balance: { $gte: amount } },
    { $inc: { balance: -amount, payout: amount } },
    { returnDocument: "after" }
  );
  if (!user) return res.status(400).json({ message: "You don't have enough balance" });
  res.json(fundsOf(user));
});

router.get("/watchlist", (req, res) => res.json(req.user.watchlist));

router.post("/watchlist", async (req, res) => {
  const name = req.body?.name;
  if (typeof name !== "string" || !stockExists(name)) {
    return res.status(400).json({ message: "Unknown stock" });
  }
  const user = await UserModel.findByIdAndUpdate(
    req.user._id,
    { $addToSet: { watchlist: name } },
    { returnDocument: "after" }
  );
  res.json(user.watchlist);
});

router.delete("/watchlist/:name", async (req, res) => {
  const user = await UserModel.findByIdAndUpdate(
    req.user._id,
    { $pull: { watchlist: req.params.name } },
    { returnDocument: "after" }
  );
  res.json(user.watchlist);
});

router.get("/tickets", async (req, res) => {
  res.json(await TicketsModel.find({ userId: req.user._id }).sort("-createdAt"));
});

router.post("/tickets", async (req, res) => {
  const topic = typeof req.body?.topic === "string" ? req.body.topic.trim() : "";
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!topic || topic.length > 100 || message.length < 10 || message.length > 1000) {
    return res.status(400).json({ message: "Describe your issue in 10 to 1000 characters" });
  }
  res.status(201).json(await TicketsModel.create({ userId: req.user._id, topic, message }));
});

module.exports = router;
