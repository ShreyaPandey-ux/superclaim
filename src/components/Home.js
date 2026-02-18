// src/pages/Home.js
import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to Health Claims Dashboard</h1>
      <p>
        This dashboard allows you to view claim summaries, patient information,
        and audit issues.
      </p>

      <div className="cards-container">
        <div className="card">
          <h2>Claims</h2>
          <p>View all claims summary and search by patient or hospital.</p>
        </div>
        <div className="card">
          <h2>Patients</h2>
          <p>Access patient information and related claim details.</p>
        </div>
        <div className="card">
          <h2>Audit</h2>
          <p>Check audit issues and discrepancies in submitted claims.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
