import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const { pathname } = useLocation();

  // The key makes a fresh navbar on every page, which closes the open mobile menu
  return (
    <nav key={pathname} className="navbar navbar-expand-md bg-light border-bottom">
      <div className="container p-2">
        <Link className="navbar-brand" to="/">
          <img
            src="/media/images/logo.svg"
            alt="TradeKite"
            style={{ width: "180px" }}
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <form className="d-flex gap-2" role="search">
            <ul className="navbar-nav mb-md-0">
              <li className="nav-item">
                <Link className="nav-link active" to="/signup">
                 Signup
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/about">
                  About
                </Link>
              </li>

               <li className="nav-item">
                <Link className="nav-link active" to="/product">
                  Product
                </Link>
              </li>

               <li className="nav-item">
                <Link className="nav-link active" to="/pricing">
                  Pricing
                </Link>
              </li>

               <li className="nav-item">
                <Link className="nav-link active" to="/support">
                  Support
                </Link>
              </li>
              
                
            </ul>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
