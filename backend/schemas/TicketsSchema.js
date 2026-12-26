const { Schema } = require("mongoose");

const TicketsSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "user", index: true },
    topic: String,
    message: String,
    status: { type: String, enum: ["OPEN", "CLOSED"], default: "OPEN" },
  },
  { timestamps: true }
);

module.exports = { TicketsSchema };
