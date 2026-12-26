import React from "react";

import { formatMoney, formatPercent, getTotals, profitClass } from "../utils";
import { useGeneralContext } from "./GeneralContext";
import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {
  const { holdings, openSellWindow } = useGeneralContext();
  const totals = getTotals(holdings);

  if (holdings.length === 0) {
    return (
      <div className="no-orders">
        <p>You don't have any holdings yet. Buy a stock from the watchlist.</p>
      </div>
    );
  }

  const data = {
    labels: holdings.map((stock) => stock.name),
    datasets: [
      {
        label: "Current value (₹)",
        data: holdings.map((stock) => stock.current),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  return (
    <>
      <h3 className="title">Holdings ({holdings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((stock) => (
              <tr key={stock._id}>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{formatMoney(stock.avg)}</td>
                <td>{formatMoney(stock.price)}</td>
                <td>{formatMoney(stock.current)}</td>
                <td className={profitClass(stock.pnl)}>{formatMoney(stock.pnl)}</td>
                <td className={profitClass(stock.net)}>{formatPercent(stock.net)}</td>
                <td className={profitClass(stock.day)}>{formatPercent(stock.day)}</td>
                <td>
                  <button className="link-button" onClick={() => openSellWindow(stock.name, "CNC")}>
                    Sell
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>{formatMoney(totals.invested)}</h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>{formatMoney(totals.current)}</h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={profitClass(totals.pnl)}>
            {formatMoney(totals.pnl)} ({formatPercent(totals.percent)})
          </h5>
          <p>P&L</p>
        </div>
      </div>
      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
