

import React from "react";
import "./Navbar.css";

function Navbar({ setPage }) {
  return (
    <nav className="nutrify-navbar">
      <div className="nav-logo" onClick={() => setPage("Home")}>
        <span>✦</span> Nutrify
      </div>

      <div className="nav-links">
        <button onClick={() => setPage("Home")}>Home</button>
        <button onClick={() => setPage("Foods")}>Foods</button>
        <button onClick={() => setPage("Track")}>Track</button>
      </div>

      <div className="nav-auth">
        <button className="nav-login" onClick={() => setPage("Login")}>
          Login
        </button>
        <button className="nav-register" onClick={() => setPage("Register")}>
          Register
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
