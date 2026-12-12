
import React from "react";
import "./Navbar.css";

function Navbar({ setPage }) {
  return (
    <nav className="main-navbar">

      <h2 className="navbar-logo">
        <span>N+</span> Nutrify
      </h2>

      <div className="navbar-links">
        <button onClick={() => setPage("Home")}>Home</button>
        <button onClick={() => setPage("Foods")}>Foods</button>
        <button onClick={() => setPage("Track")}>Track</button>
        <button onClick={() => setPage("Login")}>Login</button>
        <button onClick={() => setPage("Register")}>Register</button>
      </div>

    </nav>
  );
}

export default Navbar;
