import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import api, { errorMessage } from "../api";
import { withPrices } from "../utils";
import BuyActionWindow from "./BuyActionWindow";
import AnalyticsWindow from "./AnalyticsWindow";

const PRICE_REFRESH_MS = 3000;

const GeneralContext = React.createContext(null);

export const useGeneralContext = () => useContext(GeneralContext);

export const GeneralContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [market, setMarket] = useState({ stocks: [], indices: [] });
  const [account, setAccount] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [loadError, setLoadError] = useState("");

  const [orderWindow, setOrderWindow] = useState(null); // { uid, mode }
  const [analyticsStock, setAnalyticsStock] = useState(null);
  const [toast, setToast] = useState(null); // { text, isError }
  const toastTimer = useRef();

  const showToast = useCallback((text, isError = false) => {
    clearTimeout(toastTimer.current);
    setToast({ text, isError });
    toastTimer.current = setTimeout(() => setToast(null), 4000);
  }, []);

  const loadMarket = useCallback(async () => {
    const res = await api.get("/stocks");
    setMarket(res.data);
  }, []);

  // Everything that changes after an order or a fund transfer
  const loadAccount = useCallback(async () => {
    const [holdings, positions, orders, funds] = await Promise.all([
      api.get("/allHoldings"),
      api.get("/allPositions"),
      api.get("/allOrders"),
      api.get("/funds"),
    ]);
    setAccount({
      holdings: holdings.data,
      positions: positions.data,
      orders: orders.data,
      funds: funds.data,
    });
  }, []);

  const loadAll = useCallback(async () => {
    setLoadError("");
    try {
      // Check the login first, so a logged out user makes only one failed request
      const me = await api.get("/me");
      const [list] = await Promise.all([api.get("/watchlist"), loadMarket(), loadAccount()]);
      setWatchlist(list.data);
      setUser(me.data);
    } catch (err) {
      if (err.response?.status !== 401) setLoadError(errorMessage(err));
    }
  }, [loadMarket, loadAccount]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const isReady = Boolean(user);
  const hasOpenOrders = Boolean(account?.orders.some((order) => order.status === "OPEN"));

  useEffect(() => {
    if (!isReady) return;
    const timer = setInterval(() => {
      // A missed refresh is fine, the next one will catch up
      loadMarket().catch(() => {});
      // Waiting limit orders can fill at any time
      if (hasOpenOrders) loadAccount().catch(() => {});
    }, PRICE_REFRESH_MS);
    return () => clearInterval(timer);
  }, [isReady, hasOpenOrders, loadMarket, loadAccount]);

  const changeWatchlist = async (request) => {
    try {
      const res = await request;
      setWatchlist(res.data);
    } catch (err) {
      showToast(errorMessage(err), true);
    }
  };

  const holdings = useMemo(
    () => withPrices(account?.holdings || [], market.stocks),
    [account, market]
  );
  const positions = useMemo(
    () => withPrices(account?.positions || [], market.stocks),
    [account, market]
  );

  if (!isReady) {
    return (
      <div className="page-message">
        <p>{loadError || "Loading..."}</p>
        {loadError && (
          <button className="btn btn-blue" onClick={loadAll}>
            Try again
          </button>
        )}
      </div>
    );
  }

  return (
    <GeneralContext.Provider
      value={{
        user,
        stocks: market.stocks,
        indices: market.indices,
        watchlist,
        holdings,
        positions,
        orders: account.orders,
        funds: account.funds,
        loadAccount,
        showToast,
        addToWatchlist: (name) => changeWatchlist(api.post("/watchlist", { name })),
        removeFromWatchlist: (name) =>
          changeWatchlist(api.delete(`/watchlist/${encodeURIComponent(name)}`)),
        openBuyWindow: (uid) => setOrderWindow({ uid, mode: "BUY" }),
        openSellWindow: (uid, product) => setOrderWindow({ uid, mode: "SELL", product }),
        closeOrderWindow: () => setOrderWindow(null),
        openAnalytics: setAnalyticsStock,
        closeAnalytics: () => setAnalyticsStock(null),
      }}
    >
      {children}
      {orderWindow && (
        <BuyActionWindow
          key={`${orderWindow.uid}-${orderWindow.mode}-${orderWindow.product}`}
          {...orderWindow}
        />
      )}
      {analyticsStock && <AnalyticsWindow uid={analyticsStock} />}
      {toast && (
        <div className={toast.isError ? "toast toast-error" : "toast"} role="status">
          {toast.text}
        </div>
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
