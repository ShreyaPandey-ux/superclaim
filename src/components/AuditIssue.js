// src/pages/AuditIssues.js
import React from "react";
import { claimData } from "../Data/ClaimData";
import "./AuditIssue.css";

function AuditIssue() {
 
  const categorizedIssues = claimData.flatMap((claim) => {
   
    if (!claim.audit_issues || claim.audit_issues.length === 0) {
      return [
        {
          claim_id: claim.claim_id,
          patient_name: claim.patient_name,
          type: claim.type,
          status: claim.status,
          category: "None",
          issue: "No issues",
        },
      ];
    }

    return claim.audit_issues.map((issue) => ({
      claim_id: claim.claim_id,
      patient_name: claim.patient_name,
      type: claim.type,
      status: claim.status,
      category: issue.toLowerCase().includes("policy")
        ? "Policy Violation"
        : "Medical",
      issue: issue,
    }));
  });

  return (
    <div className="audit-container">
      <h2>Audit Issues</h2>
      <table>
        <thead>
          <tr>
            <th>Claim ID</th>
            <th>Patient</th>
            <th>Type</th>
            <th>Status</th>
            <th>Category</th>
            <th>Issue</th>
          </tr>
        </thead>
        <tbody>
          {categorizedIssues.map((item, idx) => (
            <tr
              key={idx}
              className={
                item.status === "Pending"
                  ? "status-pending"
                  : item.status === "Rejected"
                    ? "status-rejected"
                    : "status-approved"
              }
            >
              <td>{item.claim_id}</td>
              <td>{item.patient_name}</td>
              <td>{item.type}</td>
              <td>{item.status}</td>
              <td
                className={
                  item.category === "Policy Violation"
                    ? "category-policy"
                    : "category-medical"
                }
              >
                {item.category}
              </td>
              <td>{item.issue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default AuditIssue;