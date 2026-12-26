import React from "react";

// Useful sites for learning more; none of them are part of TradeKite
const apps = [
  { name: "Console", about: "Zerodha account reports", url: "https://console.zerodha.com" },
  { name: "Coin", about: "Mutual funds by Zerodha", url: "https://coin.zerodha.com" },
  { name: "Varsity", about: "Free lessons by Zerodha", url: "https://zerodha.com/varsity/" },
  { name: "TradingQ&A", about: "Trading community", url: "https://tradingqna.com" },
  { name: "Smallcase", about: "Thematic investing", url: "https://smallcase.com" },
  { name: "Sensibull", about: "Options trading", url: "https://sensibull.com" },
];

const Apps = () => {
  return (
    <>
      <h3 className="title">Useful apps</h3>
      <div className="apps-grid">
        {apps.map((app) => (
          <a
            className="app-card"
            key={app.name}
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <h4>{app.name}</h4>
            <p>{app.about}</p>
          </a>
        ))}
      </div>
    </>
  );
};

export default Apps;
