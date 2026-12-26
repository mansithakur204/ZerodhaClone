const { Schema } = require("mongoose");

// Price, P&L and day change are not stored: they are worked out from live prices.
const PositionsSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "user" },
  name: String,
  qty: Number,
  avg: Number,
});

// One row per stock per user. Old rows without a userId are ignored.
PositionsSchema.index(
  { userId: 1, name: 1 },
  { unique: true, partialFilterExpression: { userId: { $exists: true } } }
);

module.exports = { PositionsSchema };
