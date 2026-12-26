import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-12 col-md-4">
          <h1 className="mb-3 fs-2">Free to use</h1>
          <p>TradeKite is a learning project, so there are no fees and no card is needed.</p>
          <Link to="/pricing" style={{ textDecoration: "none" }}>
            See Pricing <i aria-hidden="true" className="fa-solid fa-arrow-right-long"></i>
          </Link>
        </div>
        <div className="d-none d-md-block col-md-2"></div>

        <div className="col-12 col-md-6 mb-5">
          <div className="row text-center">
            <div className="col p-3 border">
              <h1 className="mb-3">₹0</h1>
              <p>
                Brokerage on every <br /> demo order
              </p>
            </div>
            <div className="col p-3 border">
              <h1 className="mb-3">₹1,00,000</h1>
              <p>Demo money to start with</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
