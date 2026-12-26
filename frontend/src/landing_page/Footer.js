import React from "react";
import { Link } from "react-router-dom";
import ExternalLink from "./ExternalLink";
import links from "../links";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#fafafa" }}>
      <div className="container border-top mt-5">
        <div className="row mt-5">
          <div className="col-6 col-md-3 mb-4">
            <img src="/media/images/logo.svg" alt="TradeKite" style={{ width: "150px" }} />
            <p className="mt-2">&copy; 2026 TradeKite. A student project.</p>
          </div>
          <div className="col-6 col-md-3 mb-4">
            <p>TradeKite</p>
            <Link to="/about">About</Link> <br />
            <Link to="/product">Features</Link> <br />
            <Link to="/pricing">Pricing</Link> <br />
            <ExternalLink href={links.github}>Source code</ExternalLink>
          </div>
          <div className="col-6 col-md-3 mb-4">
            <p>Help</p>
            <Link to="/support">Support</Link> <br />
            <ExternalLink href={links.varsity}>Learn about markets</ExternalLink>
          </div>
          <div className="col-6 col-md-3 mb-4">
            <p>Account</p>
            <Link to="/signup">Open an account</Link> <br />
            <Link to="/login">Login</Link>
          </div>
        </div>
        <div className="mt-4 pb-4 text-muted" style={{ fontSize: "14px" }}>
          <p>
            TradeKite is a learning project. It is not a stock broker, is not registered with SEBI,
            and does not handle real money or real trades. All prices are simulated and nothing here
            is investment advice.
          </p>
          <p>
            The design is inspired by Zerodha. TradeKite is not affiliated with or endorsed by
            Zerodha.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
