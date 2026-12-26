import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <img src="/media/images/dashboard.png" alt="TradeKite dashboard" className="screenshot mb-5" />

        <h1 className="mt-5">Practice investing, without the risk</h1>
        <p>Buy and sell stocks with demo money and simulated prices</p>
        <Link to="/signup" className="p-3 btn btn-primary fs-5 mb-5" style={{ width: "auto", margin: "0 auto" }}>
          Signup Now
        </Link>
      </div>
    </div>
  );
}

export default Hero;
