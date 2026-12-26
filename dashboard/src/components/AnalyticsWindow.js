import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";

import api, { errorMessage } from "../api";
import { formatMoney, formatPercent, profitClass } from "../utils";
import { useGeneralContext } from "./GeneralContext";
import Modal from "./Modal";

ChartJS.register(CategoryScale, LinearScale, LineElement, PointElement, Tooltip);

const options = {
  responsive: true,
  animation: false,
  plugins: { legend: { display: false } },
  scales: { x: { ticks: { maxTicksLimit: 6 } } },
};

const AnalyticsWindow = ({ uid }) => {
  const { stocks, closeAnalytics } = useGeneralContext();
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const stock = stocks.find((s) => s.name === uid);

  // `stocks` changes on every price refresh, so the chart stays live
  useEffect(() => {
    let isCurrent = true;
    api
      .get(`/stocks/${encodeURIComponent(uid)}/history`)
      .then((res) => {
        if (!isCurrent) return;
        setHistory(res.data);
        setError("");
      })
      .catch((err) => isCurrent && setError(errorMessage(err)));
    return () => {
      isCurrent = false;
    };
  }, [uid, stocks]);

  const prices = history.map((point) => point.price);

  return (
    <Modal title={uid} onClose={closeAnalytics}>
      <p className="analytics-price">
        ₹{formatMoney(stock.price)}{" "}
        <span className={profitClass(stock.percent)}>{formatPercent(stock.percent)}</span>
      </p>
      {error && <p className="order-error">{error}</p>}
      {history.length > 0 && (
        <>
          <Line
            options={options}
            data={{
              labels: history.map((point) => new Date(point.time).toLocaleTimeString("en-IN")),
              datasets: [
                {
                  label: "Price",
                  data: prices,
                  borderColor: "#4184f3",
                  borderWidth: 2,
                  pointRadius: 0,
                },
              ],
            }}
          />
          <p className="hint">
            Last few minutes: low ₹{formatMoney(Math.min(...prices))}, high ₹
            {formatMoney(Math.max(...prices))}
          </p>
        </>
      )}
    </Modal>
  );
};

export default AnalyticsWindow;
