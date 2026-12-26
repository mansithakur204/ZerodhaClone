import React from "react";

function GoodToKnow() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-top">
        <h3 className="fs-5">Good to know</h3>
        <ul style={{ lineHeight: "2.5" }} className="text-muted">
          <li>Real brokers charge brokerage, taxes and other fees. TradeKite leaves these out.</li>
          <li>Intraday positions are not closed automatically at the end of the day.</li>
          <li>Short selling and leverage are not supported.</li>
          <li>Demo money has no value and can't be paid out.</li>
        </ul>
      </div>
    </div>
  );
}

export default GoodToKnow;
