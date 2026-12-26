import React, { useState } from "react";

import api, { errorMessage } from "../api";
import { formatMoney, getTotals } from "../utils";
import { useGeneralContext } from "./GeneralContext";
import Modal from "./Modal";

const FundsForm = ({ type, onClose }) => {
  const { funds, loadAccount, showToast } = useGeneralContext();
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const isAdd = type === "add";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError("");
    try {
      await api.post(`/funds/${type}`, { amount: Number(amount) });
      await loadAccount().catch(() => {});
      showToast(`₹${formatMoney(Number(amount))} ${isAdd ? "added" : "withdrawn"}`);
      onClose();
    } catch (err) {
      setError(errorMessage(err));
      setIsSaving(false);
    }
  };

  return (
    <Modal title={isAdd ? "Add funds" : "Withdraw funds"} onClose={onClose}>
      <form className="funds-form" onSubmit={handleSubmit}>
        <label htmlFor="amount">Amount (₹)</label>
        <input
          id="amount"
          type="number"
          min="1"
          max="1000000"
          step="0.01"
          required
          autoFocus
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <p className="hint">
          Available ₹{formatMoney(funds.balance)}. This is demo money, no real payment is made.
        </p>
        {error && (
          <p className="order-error" role="alert">
            {error}
          </p>
        )}
        <button className={isAdd ? "btn btn-green" : "btn btn-blue"} disabled={isSaving}>
          {isSaving ? "Please wait..." : isAdd ? "Add funds" : "Withdraw"}
        </button>
      </form>
    </Modal>
  );
};

const Funds = () => {
  const { funds, positions, holdings } = useGeneralContext();
  const [openForm, setOpenForm] = useState(null); // "add" or "withdraw"

  const rows = [
    ["Opening balance", funds.openingBalance],
    ["Payin", funds.payin],
    ["Payout", funds.payout],
    ["Invested in holdings", getTotals(holdings).invested],
  ];

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI </p>
        <button className="btn btn-green" onClick={() => setOpenForm("add")}>
          Add funds
        </button>
        <button className="btn btn-blue" onClick={() => setOpenForm("withdraw")}>
          Withdraw
        </button>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{formatMoney(funds.balance)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{formatMoney(getTotals(positions).invested)}</p>
            </div>
            <hr />
            {rows.map(([label, value]) => (
              <div className="data" key={label}>
                <p>{label}</p>
                <p>{formatMoney(value)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>Commodity trading is not available in this demo</p>
          </div>
        </div>
      </div>

      {openForm && <FundsForm type={openForm} onClose={() => setOpenForm(null)} />}
    </>
  );
};

export default Funds;
