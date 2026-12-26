import React from "react";

import { formatMoney, formatPercent, profitClass } from "../utils";
import { useGeneralContext } from "./GeneralContext";

const Positions = () => {
  const { positions, openSellWindow } = useGeneralContext();

  if (positions.length === 0) {
    return (
      <div className="no-orders">
        <p>You don't have any positions. Intraday (MIS) orders show up here.</p>
      </div>
    );
  }

  return (
    <>
      <h3 className="title">Positions ({positions.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&L</th>
              <th>Chg.</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {positions.map((stock) => (
              <tr key={stock._id}>
                <td>MIS</td>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{formatMoney(stock.avg)}</td>
                <td>{formatMoney(stock.price)}</td>
                <td className={profitClass(stock.pnl)}>{formatMoney(stock.pnl)}</td>
                <td className={profitClass(stock.day)}>{formatPercent(stock.day)}</td>
                <td>
                  <button className="link-button" onClick={() => openSellWindow(stock.name, "MIS")}>
                    Exit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Positions;
