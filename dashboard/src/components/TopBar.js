import React from "react";

import { formatMoney, formatPercent } from "../utils";
import { useGeneralContext } from "./GeneralContext";
import Menu from "./Menu";

const TopBar = () => {
  const { indices } = useGeneralContext();

  return (
    <div className="topbar-container">
      <div className="indices-container" title="Simulated prices">
        {indices.map((item) => (
          <div className="nifty" key={item.name}>
            <p className="index">{item.name}</p>
            <p className={item.isDown ? "index-points down" : "index-points up"}>
              {formatMoney(item.price)}
            </p>
            <p className="percent">{formatPercent(item.percent)}</p>
          </div>
        ))}
      </div>

      <Menu />
    </div>
  );
};

export default TopBar;
