// Starting price and day change. After this, utils/market.js moves the prices.
const stocks = [
  { name: "INFY", price: 1555.45, percent: -1.6 },
  { name: "ONGC", price: 116.8, percent: -0.09 },
  { name: "TCS", price: 3194.8, percent: -0.25 },
  { name: "KPITTECH", price: 266.45, percent: 3.54 },
  { name: "QUICKHEAL", price: 308.55, percent: -0.15 },
  { name: "WIPRO", price: 577.75, percent: 0.32 },
  { name: "M&M", price: 779.8, percent: -0.01 },
  { name: "RELIANCE", price: 2112.4, percent: 1.44 },
  { name: "HUL", price: 512.4, percent: 1.04 },
  { name: "BHARTIARTL", price: 541.15, percent: 2.99 },
  { name: "HDFCBANK", price: 1522.35, percent: 0.11 },
  { name: "HINDUNILVR", price: 2417.4, percent: 0.21 },
  { name: "ITC", price: 207.9, percent: 0.8 },
  { name: "SBIN", price: 430.2, percent: -0.34 },
  { name: "SGBMAY29", price: 4719.0, percent: 0.15 },
  { name: "TATAPOWER", price: 124.15, percent: -0.24 },
  { name: "EVEREADY", price: 312.35, percent: -1.24 },
  { name: "JUBLFOOD", price: 3082.65, percent: -1.35 },
];

const indices = [
  { name: "NIFTY 50", price: 19425.35, percent: 0.42 },
  { name: "SENSEX", price: 65280.45, percent: 0.38 },
];

// Demo portfolio given to every new account so the dashboard is not empty.
const starterHoldings = [
  { name: "BHARTIARTL", qty: 2, avg: 538.05 },
  { name: "HDFCBANK", qty: 2, avg: 1383.4 },
  { name: "INFY", qty: 1, avg: 1350.5 },
  { name: "ITC", qty: 5, avg: 202.0 },
  { name: "RELIANCE", qty: 1, avg: 2193.7 },
  { name: "SBIN", qty: 4, avg: 324.35 },
];

const defaultWatchlist = stocks.slice(0, 9).map((stock) => stock.name);

module.exports = { stocks, indices, starterHoldings, defaultWatchlist };
