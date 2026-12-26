import React from "react";
import { Link } from "react-router-dom";

const points = [
  ["No real money", "All balances are demo money. You can make mistakes and learn from them."],
  ["Prices that move", "Simulated prices change every 3 seconds, and your profit and loss with them."],
  ["Real order rules", "You can't spend more than your balance or sell shares you don't own."],
  ["Your own account", "Your orders, holdings and watchlist are saved and visible only to you."],
];

function Stats() {
  return (
    <div className="container p-3">
      <div className="row p-5">
        <div className="col-12 col-md-6 p-5">
          <h1 className="fs-2 mb-5">Why TradeKite</h1>
          {points.map(([title, text]) => (
            <React.Fragment key={title}>
              <h2 className="fs-4">{title}</h2>
              <p className="text-muted">{text}</p>
            </React.Fragment>
          ))}
        </div>
        <div className="col-12 col-md-6 p-5">
          <img src="/media/images/holdings.png" alt="Holdings page" className="screenshot" />
          <div className="text-center mt-4">
            <Link to="/product" style={{ textDecoration: "none" }}>
              Explore the features{" "}
              <i aria-hidden="true" className="fa-solid fa-arrow-right-long"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
