// src/components/Navbar.js
import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Health Claims App</h2>
      <ul className="nav-links">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/claims"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Claim Summary
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/patients"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Patient Info
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/audit"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Audit Issues
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/bills"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Bills
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/documents"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            Document Segment
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
