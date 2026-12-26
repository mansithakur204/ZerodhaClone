const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const tradingRoutes = require("./routes/trading");
const accountRoutes = require("./routes/account");
const { requireAuth } = require("./middleware/auth");
const { startMarket, getQuotes, getIndices, getHistory } = require("./utils/market");
const { matchOpenOrders } = require("./utils/orders");

const PORT = process.env.PORT || 3002;
const clientUrls = (
  process.env.CLIENT_URLS || "http://localhost:3000,http://localhost:3001"
).split(",");

const app = express();
const api = express.Router();

// Render puts one proxy in front of the app; needed to see the real client IP
if (process.env.NODE_ENV === "production") app.set("trust proxy", 1);

app.use(cors({ origin: clientUrls, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/api", api);

// Public
api.use(authRoutes);
api.get("/stocks", (req, res) => {
  res.json({ stocks: getQuotes(), indices: getIndices() });
});
api.get("/stocks/:name/history", (req, res) => {
  const history = getHistory(req.params.name);
  if (!history) return res.status(404).json({ message: "Unknown stock" });
  res.json(history);
});

// Everything below needs a logged in user
api.use(requireAuth);
api.use(tradingRoutes);
api.use(accountRoutes);
api.use((req, res) => res.status(404).json({ message: "Not found" }));

// In production this server also serves the two React apps
if (process.env.NODE_ENV === "production") {
  const serveApp = (url, folder) => {
    const build = path.join(__dirname, "..", folder, "build");
    app.use(url, express.static(build));
    // React Router handles the page, so any other path gets index.html
    app.use(url, (req, res, next) => {
      if (req.method !== "GET") return next();
      res.sendFile("index.html", { root: build });
    });
  };
  serveApp("/dashboard", "dashboard");
  serveApp("/", "frontend");
}

app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 ? "Something went wrong" : "Invalid request" });
});

const start = async () => {
  if (!process.env.MONGO_URL || !process.env.JWT_SECRET) {
    throw new Error("MONGO_URL and JWT_SECRET must be set in backend/.env");
  }
  // Connect first, so the very first request does not fail.
  await mongoose.connect(process.env.MONGO_URL, { dbName: process.env.DB_NAME || undefined });
  console.log("DB connected!");

  startMarket(matchOpenOrders);
  app.listen(PORT, () => console.log(`App started on port ${PORT}`));
};

start().catch((err) => {
  console.error("Could not start:", err.message);
  process.exit(1);
});
