import React from "react";
import ExternalLink from "../ExternalLink";
import links from "../../links";

function Team() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5 border-top">
        <h1 className="text-center ">People</h1>
      </div>

      <div
        className="row p-5  text-muted "
        style={{ lineHeight: "1.8", fontSize: "1.1em" }}
      >
        <div className="col-12 col-md-6 p-5 text-center">
          <img src="/media/images/nithinKamath.jpg" style={{borderRadius:"100%", width:"60%"}} alt="Nithin Kamath" />
          <h4 className="mt-5">Nithin Kamath</h4>
          <h6>Founder, CEO</h6>
        </div>
        <div className="col-12 col-md-6 p-5">
          <p>
           Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>
            Playing basketball is his zen.
          </p>

          <p >
            Connect on <ExternalLink href={links.nithin} style={{textDecoration:"none"}}>Homepage </ExternalLink> / <ExternalLink href={links.tradingQna} style={{textDecoration:"none"}}>TradingQnA</ExternalLink> / <ExternalLink href={links.nithinTwitter} style={{textDecoration:"none"}}>Twitter</ExternalLink>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
