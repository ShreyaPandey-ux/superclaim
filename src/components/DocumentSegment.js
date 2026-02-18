import React from "react";
import { claimData } from "../Data/ClaimData";
import "./DocumentSegment.css";

export default function DocumentSegments() {
  return (
    <div className="doc-container">
      <h2 className="title">Document Segments</h2>

      {Array.isArray(claimData) && claimData.length > 0 ? (
        claimData.map((claim) => (
          <div key={claim.id} className="claim-doc-card">
            <h3>
              Claim: {claim.claim_id} | Patient: {claim.patient_name}
            </h3>

            {Array.isArray(claim.documents) && claim.documents.length > 0 ? (
              <table className="doc-table">
                <thead>
                  <tr>
                    <th>Document Type</th>
                    <th>Page Numbers</th>
                  </tr>
                </thead>
                <tbody>
                  {claim.documents.map((doc, index) => (
                    <tr key={index}>
                      <td>{doc.type}</td>
                      <td>
                        {Array.isArray(doc.pages) && doc.pages.length > 0
                          ? doc.pages.map((page, i) => (
                              <a
                                key={i}
                                href={
                                  doc.pdfUrl
                                    ? `${doc.pdfUrl}#page=${page}`
                                    : "#"
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="page-link"
                              >
                                {page}
                              </a>
                            ))
                          : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="no-data">No documents for this claim</p>
            )}
          </div>
        ))
      ) : (
        <p className="no-data">No claims available</p>
      )}
    </div>
  );
}
