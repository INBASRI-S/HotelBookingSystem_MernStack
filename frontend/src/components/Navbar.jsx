import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const auth = useAuth();
  const handleLogout = () => {
    auth.logout();
    navigate("/login");
  };
  return (
    <nav className="navbar">
      <h2 className="logo" onClick={() => navigate("/")}>
        Luxury Stays
      </h2>
      <div className="nav-links">
        {auth.user ? (
          <>
            <button onClick={() => navigate("/")}>Home</button>
            <button onClick={() => navigate("/about")}>About</button>
            <button onClick={() => navigate("/hotels")}>Hotels</button>
            <button onClick={() => navigate("/history")}>History</button>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <button onClick={() => navigate("/login")}>Login</button>
            <button onClick={() => navigate("/signup")}>Sign up</button>
          </>
        )}
      </div>
    </nav>
  );
}