export const formatMoney = (value) =>
  value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// 3740 -> 3.74k
export const formatShort = (value) =>
  Math.abs(value) >= 1000 ? `${(value / 1000).toFixed(2)}k` : value.toFixed(2);

export const formatPercent = (value) => `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;

export const profitClass = (value) => (value >= 0 ? "profit" : "loss");

// Adds live price and P&L to holdings/positions from the API
export const withPrices = (rows, stocks) =>
  rows.map((row) => {
    const stock = stocks.find((s) => s.name === row.name);
    const price = stock ? stock.price : row.avg;
    const invested = row.avg * row.qty;
    const current = price * row.qty;
    const pnl = current - invested;
    return {
      ...row,
      price,
      invested,
      current,
      pnl,
      net: invested ? (pnl / invested) * 100 : 0,
      day: stock ? stock.percent : 0,
    };
  });

export const getTotals = (rows) => {
  const invested = rows.reduce((sum, row) => sum + row.invested, 0);
  const current = rows.reduce((sum, row) => sum + row.current, 0);
  const pnl = current - invested;
  return { invested, current, pnl, percent: invested ? (pnl / invested) * 100 : 0 };
};
