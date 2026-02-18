import React from "react";
import claimData from "../Data/ClaimData";
import "./BillTableTemp.css";

function BillTableTemp() {
  return (
    <div className="table-wrapper">
      <h2>All Hospital Bill Details</h2>

      <table>
        <thead>
          <tr>
            <th>Hospital</th>
            <th>Patient</th>
            <th>Disease</th>
            <th>Bill Type</th>
            <th>Invoice</th>
            <th>Amount (₹)</th>
          </tr>
        </thead>

        <tbody>
          {claimData.map((claim) =>
            claim.bills.map((bill, index) => (
              <tr key={claim.id + "-" + index}>
                <td>{claim.hospital_name}</td>
                <td>{claim.patient_name}</td>
                <td>{claim.diagnosis}</td>
                <td>{bill.type}</td>
                <td>{bill.invoice}</td>
                <td>₹ {bill.amount}</td>
              </tr>
            )),
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BillTableTemp;

