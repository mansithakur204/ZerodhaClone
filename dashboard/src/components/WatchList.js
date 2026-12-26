import React, { useState } from "react";

import Grow from "@mui/material/Grow";
import Tooltip from "@mui/material/Tooltip";

import BarChartOutlined from "@mui/icons-material/BarChartOutlined";
import DeleteOutlined from "@mui/icons-material/DeleteOutlined";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUp from "@mui/icons-material/KeyboardArrowUp";

import { formatMoney, formatPercent } from "../utils";
import { useGeneralContext } from "./GeneralContext";
import { DoughnutChart } from "./DoughnoutChart";

const COLORS = [
  "255, 99, 132",
  "54, 162, 235",
  "255, 206, 86",
  "75, 192, 192",
  "153, 102, 255",
  "255, 159, 64",
];

const WatchList = () => {
  const { stocks, watchlist, addToWatchlist } = useGeneralContext();
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const watched = watchlist
    .map((name) => stocks.find((stock) => stock.name === name))
    .filter(Boolean);

  // While searching, look through every stock and not just the watchlist
  const visible = query
    ? stocks.filter((stock) => stock.name.toLowerCase().includes(query))
    : watched;

  const data = {
    labels: watched.map((stock) => stock.name),
    datasets: [
      {
        label: "Price",
        data: watched.map((stock) => stock.price),
        backgroundColor: watched.map((_, i) => `rgba(${COLORS[i % COLORS.length]}, 0.5)`),
        borderColor: watched.map((_, i) => `rgba(${COLORS[i % COLORS.length]}, 1)`),
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          aria-label="Search stocks"
          placeholder="Search eg: infy, tcs, sbin"
          className="search"
          autoComplete="off"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="counts">
          {watched.length} / {stocks.length}
        </span>
      </div>

      <ul className="list">
        {visible.map((stock) => (
          <WatchListItem
            stock={stock}
            key={stock.name}
            isWatched={watchlist.includes(stock.name)}
            onAdd={() => addToWatchlist(stock.name)}
          />
        ))}
      </ul>
      {visible.length === 0 && (
        <p className="empty-list">
          {query ? `No stock found for "${search}"` : "Search for a stock to add it here"}
        </p>
      )}

      {!query && watched.length > 0 && <DoughnutChart data={data} />}
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock, isWatched, onAdd }) => {
  const trend = stock.isDown ? "down" : "up";

  return (
    <li>
      <div className="item">
        <p className={trend}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{formatPercent(stock.percent)}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="up" />
          )}
          <span className="price">{formatMoney(stock.price)}</span>
        </div>
      </div>
      <WatchListActions uid={stock.name} isWatched={isWatched} onAdd={onAdd} />
    </li>
  );
};

const ActionButton = ({ title, className, onClick, children }) => (
  <Tooltip title={title} placement="top" arrow slots={{ transition: Grow }}>
    <button className={className} aria-label={title} onClick={onClick}>
      {children}
    </button>
  </Tooltip>
);

const WatchListActions = ({ uid, isWatched, onAdd }) => {
  const { openBuyWindow, openSellWindow, openAnalytics, removeFromWatchlist } =
    useGeneralContext();

  return (
    <span className="actions">
      <span>
        <ActionButton title={`Buy ${uid}`} className="buy" onClick={() => openBuyWindow(uid)}>
          Buy
        </ActionButton>
        <ActionButton title={`Sell ${uid}`} className="sell" onClick={() => openSellWindow(uid)}>
          Sell
        </ActionButton>
        <ActionButton
          title={`${uid} chart`}
          className="action"
          onClick={() => openAnalytics(uid)}
        >
          <BarChartOutlined className="icon" />
        </ActionButton>
        {isWatched ? (
          <ActionButton
            title={`Remove ${uid} from watchlist`}
            className="action"
            onClick={() => removeFromWatchlist(uid)}
          >
            <DeleteOutlined className="icon" />
          </ActionButton>
        ) : (
          <ActionButton title={`Add ${uid} to watchlist`} className="action" onClick={onAdd}>
            +
          </ActionButton>
        )}
      </span>
    </span>
  );
};
