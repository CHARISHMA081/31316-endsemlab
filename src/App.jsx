import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Trips from "./pages/Trips";

export default function App() {
  return (
    <Router>
      <div className="p-4 min-h-screen bg-gray-100">
        <nav className="flex gap-6 text-lg mb-6 border-b pb-3">
          <Link to="/">Home</Link>
          <Link to="/trips">Trips</Link>
          <Link to="/login">Login</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
}