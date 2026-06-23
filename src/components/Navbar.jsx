import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const Navbar = () => {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="nav-brand">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="16" r="8" fill="url(#brandGrad1)" fillOpacity="0.85" />
            <circle cx="20" cy="16" r="8" fill="url(#brandGrad2)" fillOpacity="0.85" />
            <defs>
              <linearGradient id="brandGrad1" x1="4" y1="8" x2="20" y2="24" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6366f1" />
                <stop offset="1" stopColor="#a855f7" />
              </linearGradient>
              <linearGradient id="brandGrad2" x1="12" y1="8" x2="28" y2="24" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3b82f6" />
                <stop offset="1" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>
          <span className="gradient-text">SkillSwap</span>
          <span style={{ fontWeight: 400, color: "var(--text-secondary)", fontSize: "1.4rem" }}>Hub</span>
        </Link>

        <ul className="nav-links">
          <li>
            <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/explore" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
              Explore
            </NavLink>
          </li>
          {currentUser && (
            <>
              <li>
                <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
                  Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink to="/rewards" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
                  Rewards
                </NavLink>
              </li>
            </>
          )}
        </ul>

        <div className="nav-actions">
          {currentUser ? (
            <>
              <div className="coin-pill" title="Your reward coin balance">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="8" />
                  <line x1="12" y1="8" x2="12" y2="16" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                </svg>
                {currentUser.coins || 0} Coins
              </div>

              <Link to="/profile">
                <div
                  className="avatar-small"
                  style={{ background: currentUser.avatar || "var(--grad-primary)" }}
                  title="View Profile"
                >
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
              </Link>

              <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
