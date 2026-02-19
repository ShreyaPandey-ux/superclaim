import React, { useState } from "react";
import { claimData } from "../Data/ClaimData";
import "./ClaimSummary.css";

export default function ClaimSummary() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredClaims = (claimData || []).filter((claim) => {
    const claimId = claim.claim_id ? claim.claim_id.toLowerCase() : "";
    const patientName = claim.patient_name
      ? claim.patient_name.toLowerCase()
      : "";
    const hospitalName = claim.hospital_name
      ? claim.hospital_name.toLowerCase()
      : "";
    const term = searchTerm.toLowerCase();

    return (
      claimId.includes(term) ||
      patientName.includes(term) ||
      hospitalName.includes(term)
    );
  });

  return (
    <div className="claim-container">
      <h2 className="title">Claim Summary</h2>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by Claim ID, Patient, or Hospital..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span>Showing {filteredClaims.length} results</span>
      </div>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Claim ID</th>
              <th>Type</th>
              <th>Status</th>
              <th>Claimed Amount</th>
              <th>Total Bills</th>
              <th>Discrepancy</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {filteredClaims.length ? (
              filteredClaims.map((claim) => {
                const status = claim.status ? claim.status.toLowerCase() : "";
                let statusClass = "rejected";
                if (status === "approved") statusClass = "approved";
                else if (status === "pending") statusClass = "pending";

                return (
                  <tr key={claim.id}>
                    <td>{claim.claim_id || "-"}</td>
                    <td>{claim.type || "-"}</td>
                    <td className={`status ${statusClass}`}>
                      {claim.status || "-"}
                    </td>
                    <td>₹ {claim.claimed_amount || 0}</td>
                    <td>₹ {claim.total_bill_amount || 0}</td>
                    <td>₹ {claim.discrepancy_amount || 0}</td>
                    <td>{claim.discrepancy_reason || "-"}</td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" className="no-data">
                  No claims found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
