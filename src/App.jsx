
import React, { useState } from "react";

import Navbar from "./Navbar";
import Home from "./Home";
import Foods from "./Foods";
import Track from "./Track";
import Login from "./Login";
import Register from "./Register";

function App() {
  const [page, setPage] = useState("Home");

  return (
    <>
      {page !== "Home" && (
        <Navbar setPage={setPage} />
      )}

      {page === "Home" && (
        <Home setPage={setPage} />
      )}

      {page === "Foods" && (
        <Foods />
      )}

      {page === "Track" && (
        <Track />
      )}

      {page === "Login" && (
        <Login />
      )}

      {page === "Register" && (
        <Register />
      )}
    </>
  );
}

export default App;
