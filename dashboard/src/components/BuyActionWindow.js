import React, { useState } from "react";

import api, { errorMessage } from "../api";
import { formatMoney } from "../utils";
import { useGeneralContext } from "./GeneralContext";

import "./BuyActionWindow.css";

// Used for both buying and selling, depending on `mode`
const BuyActionWindow = ({ uid, mode, product: defaultProduct = "CNC" }) => {
  const { stocks, funds, holdings, positions, loadAccount, showToast, closeOrderWindow } =
    useGeneralContext();
  const stock = stocks.find((s) => s.name === uid);

  const [product, setProduct] = useState(defaultProduct);
  const [orderType, setOrderType] = useState("MARKET");
  const [stockQuantity, setStockQuantity] = useState("1");
  const [stockPrice, setStockPrice] = useState(String(stock.price));
  const [error, setError] = useState("");
  const [isPlacing, setIsPlacing] = useState(false);

  const isBuy = mode === "BUY";
  const isLimit = orderType === "LIMIT";
  const total = Number(stockQuantity) * (isLimit ? Number(stockPrice) : stock.price);

  const owned =
    (product === "MIS" ? positions : holdings).find((row) => row.name === uid)?.qty || 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsPlacing(true);
    try {
      const { data: order } = await api.post("/newOrder", {
        name: uid,
        qty: Number(stockQuantity),
        price: Number(stockPrice),
        mode,
        product,
        orderType,
      });
      await loadAccount().catch(() => {}); // the order itself is already placed

      if (order.status === "REJECTED") {
        setError(order.reason);
        setIsPlacing(false);
        return;
      }
      showToast(
        order.status === "OPEN"
          ? `Limit order placed for ${order.qty} ${uid} at ₹${formatMoney(order.price)}`
          : `${isBuy ? "Bought" : "Sold"} ${order.qty} ${uid} at ₹${formatMoney(
              order.filledPrice
            )}`
      );
      closeOrderWindow();
    } catch (err) {
      setError(errorMessage(err));
      setIsPlacing(false);
    }
  };

  return (
    <form
      className="container"
      id="buy-window"
      aria-label={`${isBuy ? "Buy" : "Sell"} ${uid}`}
      onSubmit={handleSubmit}
      onKeyDown={(e) => e.key === "Escape" && closeOrderWindow()}
    >
      <div className={isBuy ? "header" : "header header-sell"}>
        <h3>
          {isBuy ? "Buy" : "Sell"} {uid}
        </h3>
        <div className="market-options">LTP ₹{formatMoney(stock.price)}</div>
      </div>

      <div className="regular-order">
        <div className="order-options">
          <label>
            <input
              type="radio"
              name="product"
              checked={product === "CNC"}
              onChange={() => setProduct("CNC")}
            />
            Delivery (CNC)
          </label>
          <label>
            <input
              type="radio"
              name="product"
              checked={product === "MIS"}
              onChange={() => setProduct("MIS")}
            />
            Intraday (MIS)
          </label>
        </div>

        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              aria-label="Quantity"
              min="1"
              step="1"
              required
              autoFocus
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              aria-label="Price"
              min="0.05"
              step="any"
              required
              disabled={!isLimit}
              onChange={(e) => setStockPrice(e.target.value)}
              value={isLimit ? stockPrice : stock.price}
            />
          </fieldset>
        </div>

        <div className="order-options">
          <label>
            <input
              type="radio"
              name="orderType"
              checked={!isLimit}
              onChange={() => setOrderType("MARKET")}
            />
            Market
          </label>
          <label>
            <input
              type="radio"
              name="orderType"
              checked={isLimit}
              onChange={() => {
                setOrderType("LIMIT");
                setStockPrice(String(stock.price));
              }}
            />
            Limit
          </label>
        </div>

        {error && (
          <p className="order-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="buttons">
        <span>
          {isBuy
            ? `Required ₹${formatMoney(total)} / Available ₹${formatMoney(funds.balance)}`
            : `You will get ₹${formatMoney(total)} / Available qty. ${owned}`}
        </span>
        <div>
          <button
            type="submit"
            className={isBuy ? "btn btn-blue" : "btn btn-sell"}
            disabled={isPlacing}
          >
            {isPlacing ? "Placing..." : isBuy ? "Buy" : "Sell"}
          </button>
          <button type="button" className="btn btn-grey" onClick={closeOrderWindow}>
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
};

export default BuyActionWindow;
