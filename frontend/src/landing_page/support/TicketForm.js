import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { request } from "../../api";

function TicketForm({ topic, onClose }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const messageRef = useRef(null);

  useEffect(() => {
    messageRef.current.focus();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSending(true);
    try {
      await request("/tickets", { topic, message });
      setIsSent(true);
    } catch (err) {
      setError(err);
    }
    setIsSending(false);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "640px" }}>
      <div className="border rounded p-4">
        <div className="d-flex justify-content-between">
          <h2 className="fs-4">{topic}</h2>
          <button className="btn-close" aria-label="Close" onClick={onClose}></button>
        </div>

        {isSent ? (
          <div className="alert alert-success mt-3" role="status">
            Ticket created. You can see it under "Track Tickets".
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label className="form-label mt-2" htmlFor="message">
              Describe your issue
            </label>
            <textarea
              className="form-control"
              id="message"
              rows="4"
              minLength={10}
              maxLength={1000}
              required
              ref={messageRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            {error && (
              <div className="alert alert-danger py-2 mt-3" role="alert">
                {error.status === 401 ? (
                  <>
                    Please <Link to="/login">log in</Link> to create a ticket.
                  </>
                ) : (
                  error.message
                )}
              </div>
            )}
            <button className="btn btn-primary mt-3" disabled={isSending}>
              {isSending ? "Sending..." : "Create ticket"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default TicketForm;
