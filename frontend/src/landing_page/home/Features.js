import React from "react";

function Features() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 p-5">
          <img src="/media/images/order.png" alt="Buying a stock" className="screenshot" />
        </div>
        <div className="col-12 col-md-6 p-5">
          <h1>Learn trading by doing it</h1>
          <p className="mb-5">
            Every new account gets ₹1,00,000 of demo money and a sample portfolio to try:
          </p>
          <div className="row align-items-center">
            <div className="col-12 col-md-6">
              <ul>
                <li>
                  <p>Market and limit orders</p>
                </li>
                <li>
                  <p>Delivery and intraday</p>
                </li>
                <li>
                  <p>Live profit and loss</p>
                </li>
              </ul>
            </div>
            <div className="col-12 col-md-6">
              <ul>
                <li>
                  <p>Watchlist and search</p>
                </li>
                <li>
                  <p>Price charts</p>
                </li>
                <li>
                  <p>Adding and withdrawing funds</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;
