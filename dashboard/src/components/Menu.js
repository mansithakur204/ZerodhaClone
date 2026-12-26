import React, { useEffect, useRef, useState } from "react";

import { NavLink } from "react-router-dom";

import api, { errorMessage, LANDING_URL } from "../api";
import { useGeneralContext } from "./GeneralContext";

const menuItems = [
  { to: "/", label: "Dashboard" },
  { to: "/orders", label: "Orders" },
  { to: "/holdings", label: "Holdings" },
  { to: "/positions", label: "Positions" },
  { to: "/funds", label: "Funds" },
  { to: "/apps", label: "Apps" },
];

const Menu = () => {
  const { user, showToast } = useGeneralContext();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const profileRef = useRef(null);

  // Close the dropdown on a click anywhere else
  useEffect(() => {
    const handleClick = (e) => {
      if (!profileRef.current?.contains(e.target)) setIsProfileDropdownOpen(false);
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const handleLogout = async () => {
    try {
      await api.post("/logout");
      window.location.href = `${LANDING_URL}/`;
    } catch (err) {
      showToast(errorMessage(err), true);
    }
  };

  const initials = user.name
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="menu-container">
      <img src={`${process.env.PUBLIC_URL}/logo.svg`} alt="TradeKite" style={{ width: "44px" }} />
      <div className="menus">
        <ul>
          {menuItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end
                className={({ isActive }) => (isActive ? "menu selected" : "menu")}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <hr />
        <div className="profile-wrapper" ref={profileRef}>
          <button
            className="profile"
            aria-expanded={isProfileDropdownOpen}
            onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
          >
            <span className="avatar">{initials}</span>
            <span className="username">{user.name}</span>
          </button>
          {isProfileDropdownOpen && (
            <div className="profile-dropdown">
              <strong>{user.name}</strong>
              <small>{user.email}</small>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
