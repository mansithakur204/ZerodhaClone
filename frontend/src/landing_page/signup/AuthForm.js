import React, { useState } from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_URL, request } from "../../api";

// Shared by the Signup and Login pages
function AuthForm({ isSignup }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await request(isSignup ? "/signup" : "/login", form);
      window.location.href = DASHBOARD_URL;
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="container p-4 my-5" style={{ maxWidth: "460px" }}>
      <h1 className="fs-2">{isSignup ? "Open a demo account" : "Login"}</h1>
      <p className="text-muted">
        {isSignup
          ? "Start with ₹1,00,000 of demo money and a sample portfolio."
          : "Welcome back! Log in to open your dashboard."}
      </p>
      <div className="alert alert-warning py-2" style={{ fontSize: "14px" }}>
        This is a student project, not the real Zerodha. Please don't use your real Zerodha
        password here.
      </div>

      <form onSubmit={handleSubmit}>
        {isSignup && (
          <div className="mb-3">
            <label className="form-label" htmlFor="name">
              Name
            </label>
            <input
              className="form-control"
              id="name"
              name="name"
              autoComplete="name"
              maxLength={60}
              required
              value={form.name}
              onChange={handleChange}
            />
          </div>
        )}
        <div className="mb-3">
          <label className="form-label" htmlFor="email">
            Email
          </label>
          <input
            className="form-control"
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="password">
            Password
          </label>
          <input
            className="form-control"
            id="password"
            name="password"
            type="password"
            autoComplete={isSignup ? "new-password" : "current-password"}
            minLength={isSignup ? 8 : undefined}
            required
            value={form.password}
            onChange={handleChange}
          />
          {isSignup && <div className="form-text">At least 8 characters</div>}
        </div>

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        <button className="btn btn-primary w-100 p-2" disabled={isLoading}>
          {isLoading ? "Please wait..." : isSignup ? "Sign up" : "Login"}
        </button>
      </form>

      <p className="mt-3 text-center">
        {isSignup ? "Already have an account? " : "New here? "}
        <Link to={isSignup ? "/login" : "/signup"}>{isSignup ? "Login" : "Sign up"}</Link>
      </p>
    </div>
  );
}

export default AuthForm;
