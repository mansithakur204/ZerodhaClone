import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2 text-center">
          A safe place to learn how trading works, <br /> without risking real money.
        </h1>
      </div>

      <div
        className="row p-5 mt-5 border-top text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.1em" }}
      >
        <div className="col-12 col-md-6 p-5">
          <p>
            TradeKite is a student project. It copies the way a stock trading app works: you place
            an order, it fills at the current price, and your portfolio changes.
          </p>
          <p>
            The prices are simulated and the money is not real, so nothing here is investment
            advice.
          </p>
        </div>
        <div className="col-12 col-md-6 p-5">
          <p>
            The design is inspired by Zerodha, one of the best known trading platforms in India.
            TradeKite is not connected to Zerodha in any way.
          </p>
          <p>
            It is built from scratch with React, Express and MongoDB, including login, order
            matching and live prices.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
