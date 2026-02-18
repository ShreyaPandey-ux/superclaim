import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ClaimSummary from "./components/ClaimSummary";
import PatientInfo from "./components/PatientInfo";
import AuditIssues from "./components/AuditIssue";
import Bills from "./components/Bills"; 
import DocumentSegment from "./components/DocumentSegment"; 


function App() {
  return (
    <Router>
      <Navbar />
      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/claims" element={<ClaimSummary />} />
          <Route path="/patients" element={<PatientInfo />} />
          <Route path="/audit" element={<AuditIssues />} />
          <Route path="/bills" element={<Bills />} /> 
          <Route path="/documents" element={<DocumentSegment />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;
