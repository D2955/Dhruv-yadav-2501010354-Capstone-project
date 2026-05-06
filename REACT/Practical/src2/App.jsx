import React, { Component } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";

class App extends Component {
  render() {
    return (
      <BrowserRouter>
        <nav style={{ padding: "10px", background: "#222" }}>
          <Link to="/" style={{ color: "#fff", marginRight: "10px" }}>Home</Link>
          <Link to="/dashboard" style={{ color: "#fff" }}>Dashboard</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    );
  }
}

export default App;