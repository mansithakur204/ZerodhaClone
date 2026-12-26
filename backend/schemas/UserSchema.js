const { Schema } = require("mongoose");

const UserSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false }, // bcrypt hash
    balance: { type: Number, default: 100000 },
    openingBalance: { type: Number, default: 100000 },
    payin: { type: Number, default: 0 },
    payout: { type: Number, default: 0 },
    watchlist: [String],
  },
  { timestamps: true }
);

module.exports = { UserSchema };
