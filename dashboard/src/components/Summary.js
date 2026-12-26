import React from "react";

import { formatPercent, formatShort, getTotals, profitClass } from "../utils";
import { useGeneralContext } from "./GeneralContext";

const Summary = () => {
  const { user, funds, holdings, positions } = useGeneralContext();
  const totals = getTotals(holdings);
  const marginUsed = getTotals(positions).invested;

  return (
    <>
      <div className="username">
        <h6>Hi, {user.name.split(" ")[0]}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{formatShort(funds.balance)}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>{formatShort(marginUsed)}</span>{" "}
            </p>
            <p>
              Opening balance <span>{formatShort(funds.openingBalance)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({holdings.length})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={profitClass(totals.pnl)}>
              {formatShort(totals.pnl)}{" "}
              <small className={profitClass(totals.pnl)}>{formatPercent(totals.percent)}</small>
            </h3>
            <p>P&L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{formatShort(totals.current)}</span>{" "}
            </p>
            <p>
              Investment <span>{formatShort(totals.invested)}</span>{" "}
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;
