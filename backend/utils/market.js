// Simulated market: prices take a small random step every few seconds.
const { stocks, indices } = require("../data/stocks");

const TICK_MS = 3000;
const HISTORY_SIZE = 60;
const MAX_DAY_MOVE = 0.05; // stay within 5% of the previous close

const roundToTick = (price) => Number((Math.round(price / 0.05) * 0.05).toFixed(2));

const nextPrice = (item) => {
  const moved = item.price * (1 + (Math.random() - 0.5) * 0.003);
  const low = item.prevClose * (1 - MAX_DAY_MOVE);
  const high = item.prevClose * (1 + MAX_DAY_MOVE);
  return roundToTick(Math.min(high, Math.max(low, moved)));
};

const createItem = ({ name, price, percent }) => ({
  name,
  price,
  prevClose: price / (1 + percent / 100),
  history: [{ time: Date.now(), price }],
});

const market = new Map(stocks.map((s) => [s.name, createItem(s)]));
const indexList = indices.map(createItem);

const tick = () => {
  for (const item of [...market.values(), ...indexList]) {
    item.price = nextPrice(item);
    item.history.push({ time: Date.now(), price: item.price });
    if (item.history.length > HISTORY_SIZE) item.history.shift();
  }
};

const toQuote = ({ name, price, prevClose }) => {
  const percent = Number((((price - prevClose) / prevClose) * 100).toFixed(2));
  return { name, price, percent, isDown: percent < 0 };
};

const getQuotes = () => [...market.values()].map(toQuote);
const getIndices = () => indexList.map(toQuote);
const getPrice = (name) => market.get(name)?.price;
const getHistory = (name) => market.get(name)?.history;
const stockExists = (name) => market.has(name);

const startMarket = (onTick) => {
  setInterval(() => {
    tick();
    onTick();
  }, TICK_MS);
};

module.exports = { startMarket, getQuotes, getIndices, getPrice, getHistory, stockExists };
