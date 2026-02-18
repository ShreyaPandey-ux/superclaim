// src/pages/BillDetails.js
import React from "react";
import { claimData } from "../Data/ClaimData";
import "./Bills.css";

export default function Bills() {
  return (
    <div className="bill-container">
      <h2 className="title">Bills and Items Details</h2>

      {claimData.length === 0 ? (
        <p className="no-data">No claims available</p>
      ) : (
        claimData.map((claim) => (
          <div key={claim.id} className="claim-bills-card">
            <h3>
              Claim: {claim.claim_id} | Patient: {claim.patient_name} |
              Hospital: {claim.hospital_name}
            </h3>

            {claim.bills && claim.bills.length > 0 ? (
              claim.bills.map((bill) => (
                <div key={bill.invoice} className="bill-card">
                  {/* Invoice Details */}
                  <table className="invoice-table">
                    <thead>
                      <tr>
                        <th>Invoice Number</th>
                        <th>Date</th>
                        <th>Amount</th>
                        <th>Page Number</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>{bill.invoice}</td>
                        <td>{bill.date}</td>
                        <td>₹ {bill.amount}</td>
                        <td>{bill.page_number}</td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Items Table */}
                  <table className="items-table">
                    <thead>
                      <tr>
                        <th>Item Name</th>
                        <th>Category</th>
                        <th>Amount</th>
                        <th>NME</th>
                        <th>Deduction Reason</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bill.items.map((item, index) => (
                        <tr
                          key={index}
                          className={item.is_nme ? "nme-item" : ""}
                        >
                          <td>{item.name}</td>
                          <td>{item.category}</td>
                          <td>₹ {item.amount}</td>
                          <td>{item.is_nme ? "Yes" : "No"}</td>
                          <td>{item.deduction_reason || "-"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))
            ) : (
              <p className="no-data">No bills found for this claim</p>
            )}
          </div>
        ))
      )}
    </div>
  );
}
