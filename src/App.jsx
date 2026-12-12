
import React, { useState } from "react";

import Navbar from "./src/Navbar";
import Home from "./src/Home";
import Foods from "./src/Foods";
import Track from "./src/Track";
import Login from "./src/Login";
import Register from "./src/Register";

function App() {
  const [page, setPage] = useState("Home");

  return (
    <>
      {page !== "Home" && <Navbar setPage={setPage} />}
      {page === "Home" && <Home setPage={setPage} />}
      {page === "Foods" && <Foods />}
      {page === "Track" && <Track />}
      {page === "Login" && <Login />}
      {page === "Register" && <Register />}
    </>
  );
}

export default App;
