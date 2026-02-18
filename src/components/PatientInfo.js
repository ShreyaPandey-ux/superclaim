import React, { useState } from "react";
import { claimData } from "../Data/ClaimData";
import "./PatientInfo.css";

export default function PatientInfo() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredClaims = claimData.filter(
    (claim) =>
      claim.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.policy_number.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="patient-container">
      <h2 className="title">Patient Info</h2>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search by Patient Name or Policy..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span>Showing {filteredClaims.length} results</span>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>DOB</th>
              <th>Policy Number</th>
              <th>Phone</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {filteredClaims.length > 0 ? (
              filteredClaims.map((claim) => (
                <tr key={claim.id}>
                  <td>{claim.patient_name}</td>
                  <td>{claim.dob}</td>
                  <td>{claim.policy_number}</td>
                  <td>{claim.contact.phone}</td>
                  <td>{claim.contact.email}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">
                  No patient info found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
