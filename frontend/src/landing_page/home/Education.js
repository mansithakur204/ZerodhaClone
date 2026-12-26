import React from "react";
import ExternalLink from "../ExternalLink";
import links from "../../links";

function Education() {
  return (
    <div className="container mt-5">
      <div className="row">
        <h1 className="mb-4 fs-2">Learn more about markets</h1>
        <div className="col-12 col-md-6 mb-4">
          <p>
            Varsity by Zerodha is a free set of lessons on the stock market, from the basics to
            advanced trading.
          </p>
          <ExternalLink href={links.varsity} style={{ textDecoration: "none" }}>
            Varsity <i aria-hidden="true" className="fa-solid fa-arrow-right-long"></i>
          </ExternalLink>
        </div>
        <div className="col-12 col-md-6 mb-4">
          <p>
            TradingQ&A is a community where you can ask questions about trading and investing.
          </p>
          <ExternalLink href={links.tradingQna} style={{ textDecoration: "none" }}>
            TradingQ&A <i aria-hidden="true" className="fa-solid fa-arrow-right-long"></i>
          </ExternalLink>
        </div>
      </div>
    </div>
  );
}

export default Education;
