import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { request } from "../../api";

function TrackTickets({ onClose }) {
  const [tickets, setTickets] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    request("/tickets").then(setTickets).catch(setError);
  }, []);

  return (
    <div className="container mt-5" style={{ maxWidth: "640px" }}>
      <div className="border rounded p-4">
        <div className="d-flex justify-content-between">
          <h2 className="fs-4">Your tickets</h2>
          <button className="btn-close" aria-label="Close" onClick={onClose}></button>
        </div>

        {!tickets && !error && <p>Loading...</p>}
        {error && (
          <p role="alert">
            {error.status === 401 ? (
              <>
                Please <Link to="/login">log in</Link> to see your tickets.
              </>
            ) : (
              error.message
            )}
          </p>
        )}
        {tickets?.length === 0 && <p>You haven't created any tickets yet.</p>}
        {tickets?.map((ticket) => (
          <div className="border-top py-3" key={ticket._id}>
            <strong>{ticket.topic}</strong>{" "}
            <span className="badge text-bg-primary">{ticket.status}</span>
            <p className="mb-1">{ticket.message}</p>
            <small className="text-muted">
              {new Date(ticket.createdAt).toLocaleString("en-IN")}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrackTickets;
