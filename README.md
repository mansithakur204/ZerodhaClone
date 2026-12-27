# TradeKite

A full stack practice trading app, built with React, Express and MongoDB for learning.
The design is inspired by Zerodha.
It uses **simulated prices and demo money**. It is not affiliated with Zerodha.

**Live demo:** https://tradekite-2z1e.onrender.com (the first visit can take about a minute while the free server wakes up)

## Features

- Sign up, log in and log out (bcrypt password hashes, JWT in an httpOnly cookie)
- Buy and sell with market or limit orders; delivery (CNC) and intraday (MIS)
- Limit orders wait until the price is reached, and can be cancelled
- Holdings, positions, funds and P&L update with prices that move every 3 seconds
- Watchlist with search, add, remove and a live price chart
- Add and withdraw demo funds
- Landing site with a support page to create and track tickets

## Project structure

| Folder      | What it is                | Port |
| ----------- | ------------------------- | ---- |
| `frontend`  | Landing site, login/signup | 3000 |
| `dashboard` | Trading dashboard          | 3001 |
| `backend`   | Express API and MongoDB    | 3002 |

## Run locally

1. In `backend`, copy `.env.example` to `.env` and fill in `MONGO_URL` and `JWT_SECRET`.
2. Run `npm install` in all three folders.
3. Run `npm start` in each folder, in three terminals.
4. Open http://localhost:3000 and sign up.

Tests: run `npm test` in `frontend` or `dashboard`.

## Deploy on Render

`render.yaml` runs everything as one web service: the landing site on `/`, the dashboard on
`/dashboard` and the API on `/api`. In Render choose **New > Blueprint**, pick this repo and
enter `MONGO_URL`. MongoDB Atlas must allow connections from Render under **Network Access**.

## Known limits

- Prices are random, not real market data, and restart when the server restarts.
- No short selling, leverage or automatic intraday square-off.
- The free Render plan sleeps when idle, so the first visit can take about a minute.
