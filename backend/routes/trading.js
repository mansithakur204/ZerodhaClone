const express = require("express");
const { isValidObjectId } = require("mongoose");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { getPrice, stockExists } = require("../utils/market");
const { tryFillOrder } = require("../utils/orders");

const router = express.Router();

router.get("/allHoldings", async (req, res) => {
  res.json(await HoldingsModel.find({ userId: req.user._id, qty: { $gt: 0 } }).sort("name"));
});

router.get("/allPositions", async (req, res) => {
  res.json(await PositionsModel.find({ userId: req.user._id, qty: { $gt: 0 } }).sort("name"));
});

router.get("/allOrders", async (req, res) => {
  res.json(await OrdersModel.find({ userId: req.user._id }).sort("-createdAt").limit(100));
});

router.post("/newOrder", async (req, res) => {
  const { name, mode, product = "CNC", orderType = "MARKET" } = req.body || {};
  const qty = Number(req.body?.qty);

  if (typeof name !== "string" || !stockExists(name)) {
    return res.status(400).json({ message: "Unknown stock" });
  }
  if (!["BUY", "SELL"].includes(mode)) {
    return res.status(400).json({ message: "Order must be BUY or SELL" });
  }
  if (!["CNC", "MIS"].includes(product) || !["MARKET", "LIMIT"].includes(orderType)) {
    return res.status(400).json({ message: "Invalid product or order type" });
  }
  if (!Number.isInteger(qty) || qty < 1 || qty > 100000) {
    return res.status(400).json({ message: "Quantity must be a whole number, 1 or more" });
  }
  const price = orderType === "LIMIT" ? Number(req.body.price) : getPrice(name);
  if (!Number.isFinite(price) || price <= 0 || price > 1000000) {
    return res.status(400).json({ message: "Enter a valid price" });
  }

  const order = await OrdersModel.create({
    userId: req.user._id,
    name,
    qty,
    price,
    mode,
    product,
    orderType,
  });
  res.status(201).json(await tryFillOrder(order));
});

router.post("/orders/:id/cancel", async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: "Order not found" });
  }
  const order = await OrdersModel.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id, status: "OPEN" },
    { status: "CANCELLED" },
    { returnDocument: "after" }
  );
  if (!order) return res.status(409).json({ message: "This order is no longer open" });
  res.json(order);
});

module.exports = router;
