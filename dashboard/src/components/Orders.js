import React from "react";

import api, { errorMessage } from "../api";
import { formatMoney } from "../utils";
import { useGeneralContext } from "./GeneralContext";

const formatTime = (date) =>
  new Date(date).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

const Orders = () => {
  const { orders, loadAccount, showToast, stocks, openBuyWindow } = useGeneralContext();

  const handleCancel = async (order) => {
    try {
      await api.post(`/orders/${order._id}/cancel`);
      showToast(`${order.name} order cancelled`);
    } catch (err) {
      showToast(errorMessage(err), true);
    }
    loadAccount().catch(() => {});
  };

  if (orders.length === 0) {
    return (
      <div className="orders">
        <div className="no-orders">
          <p>You haven't placed any orders yet</p>

          <button className="btn" onClick={() => openBuyWindow(stocks[0].name)}>
            Get started
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <h3 className="title">Orders ({orders.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Type</th>
              <th>Instrument</th>
              <th>Product</th>
              <th>Qty.</th>
              <th>Price</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{formatTime(order.createdAt)}</td>
                <td className={order.mode === "BUY" ? "mode-buy" : "mode-sell"}>{order.mode}</td>
                <td>{order.name}</td>
                <td>
                  {order.product} / {order.orderType}
                </td>
                <td>{order.qty}</td>
                <td>{formatMoney(order.filledPrice ?? order.price)}</td>
                <td>
                  <span className={`status status-${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                  {order.reason && <small className="order-reason">{order.reason}</small>}
                </td>
                <td>
                  {order.status === "OPEN" && (
                    <button className="link-button" onClick={() => handleCancel(order)}>
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Orders;
