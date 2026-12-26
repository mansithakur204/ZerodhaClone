const { UserModel } = require("../model/UserModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { getPrice } = require("./market");

const money = (value) => Number(value.toFixed(2));

// Delivery (CNC) goes to holdings, intraday (MIS) goes to positions.
const bookFor = (product) => (product === "MIS" ? PositionsModel : HoldingsModel);

const canFill = (order, ltp) => {
  if (order.orderType === "MARKET") return true;
  return order.mode === "BUY" ? ltp <= order.price : ltp >= order.price;
};

const buy = async (order, price) => {
  const cost = money(price * order.qty);

  // The balance check and the debit are one query, so two orders
  // at the same time can never spend the same money.
  const user = await UserModel.findOneAndUpdate(
    { _id: order.userId, balance: { $gte: cost } },
    { $inc: { balance: -cost } }
  );
  if (!user) return "Insufficient funds";

  const oldQty = { $ifNull: ["$qty", 0] };
  const oldAvg = { $ifNull: ["$avg", 0] };
  const newQty = { $add: [oldQty, order.qty] };
  try {
    await bookFor(order.product).findOneAndUpdate(
      { userId: order.userId, name: order.name },
      [
        {
          $set: {
            avg: { $divide: [{ $add: [{ $multiply: [oldQty, oldAvg] }, cost] }, newQty] },
            qty: newQty,
          },
        },
      ],
      { upsert: true, updatePipeline: true }
    );
  } catch (err) {
    await UserModel.updateOne({ _id: order.userId }, { $inc: { balance: cost } });
    throw err;
  }
  return null;
};

const sell = async (order, price) => {
  const Book = bookFor(order.product);
  const row = await Book.findOneAndUpdate(
    { userId: order.userId, name: order.name, qty: { $gte: order.qty } },
    { $inc: { qty: -order.qty } }
  );
  if (!row) return `Not enough ${order.name} quantity to sell`;

  await UserModel.updateOne(
    { _id: order.userId },
    { $inc: { balance: money(price * order.qty) } }
  );
  await Book.deleteOne({ _id: row._id, qty: 0 });
  return null;
};

// Fills the order if its price is reached. Returns the latest order.
const tryFillOrder = async (order) => {
  const price = getPrice(order.name);
  if (!price || !canFill(order, price)) return order;

  // Claim it first, so an order cannot be filled twice or filled after a cancel.
  const claimed = await OrdersModel.findOneAndUpdate(
    { _id: order._id, status: "OPEN" },
    { status: "COMPLETE", filledPrice: price },
    { returnDocument: "after" }
  );
  if (!claimed) return OrdersModel.findById(order._id);

  let reason;
  try {
    reason = await (claimed.mode === "BUY" ? buy : sell)(claimed, price);
  } catch (err) {
    console.error("Order failed:", err.message);
    reason = "Something went wrong while placing the order";
  }
  if (!reason) return claimed;

  return OrdersModel.findByIdAndUpdate(
    claimed._id,
    { status: "REJECTED", reason, $unset: { filledPrice: 1 } },
    { returnDocument: "after" }
  );
};

// Runs on every market tick to fill waiting limit orders.
let isMatching = false;
const matchOpenOrders = async () => {
  if (isMatching) return;
  isMatching = true;
  try {
    const openOrders = await OrdersModel.find({ status: "OPEN", userId: { $exists: true } });
    for (const order of openOrders) await tryFillOrder(order);
  } catch (err) {
    console.error("Matching failed:", err.message);
  } finally {
    isMatching = false;
  }
};

module.exports = { tryFillOrder, matchOpenOrders };
