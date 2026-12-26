const { Schema } = require("mongoose");

const OrdersSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "user", index: true },
    name: String,
    qty: Number,
    price: Number, // limit price, or the price at the time of a market order
    filledPrice: Number,
    mode: { type: String, enum: ["BUY", "SELL"] },
    product: { type: String, enum: ["CNC", "MIS"], default: "CNC" },
    orderType: { type: String, enum: ["MARKET", "LIMIT"], default: "MARKET" },
    status: {
      type: String,
      enum: ["OPEN", "COMPLETE", "REJECTED", "CANCELLED"],
      default: "OPEN",
    },
    reason: String,
  },
  { timestamps: true }
);

module.exports = { OrdersSchema };
