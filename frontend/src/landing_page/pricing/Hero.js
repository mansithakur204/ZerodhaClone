import React from "react";

const plans = [
  ["pricingEquity.svg", "Free delivery orders", "Buy stocks and keep them in your holdings with no brokerage."],
  ["pricingEquity.svg", "Free intraday orders", "Open and exit positions as often as you like with no brokerage."],
  ["pricingEquity.svg", "Free account", "No opening or yearly charges. Demo money can be added at any time."],
];

function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-bottom text-center">
        <h1>Pricing</h1>
        <h3 className="text-muted mt-3 fs-5">Everything is free, because nothing here is real money</h3>
      </div>
      <div className="row p-5 mt-5 text-center">
        {plans.map(([image, title, text]) => (
          <div className="col-12 col-md-4 p-4" key={title}>
            <img src={`/media/images/${image}`} alt="" />
            <h1 className="fs-3">{title}</h1>
            <p className="text-muted">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Hero;
