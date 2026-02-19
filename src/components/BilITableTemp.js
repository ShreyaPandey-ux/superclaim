import React from "react";
import claimData from "../Data/ClaimData";
import "./BillTableTemp.css";

function BillTableTemp() {
  return (
    <div className="table-wrapper">
        <h2>All Hospital Bill Details</h2>
<table className="bill-table">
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
    {claimsData.map((singleClaim) => {
      if (!singleClaim.bills || singleClaim.bills.length === 0) {
        return null;
      }
      return singleClaim.bills.map((billItem, idx) => {
        const rowKey = singleClaim.id + "-" + idx;
        let amountDisplay = "₹ " + billItem.amount;
        return (
          <tr key={rowKey}>
            <td>{singleClaim.hospital_name}</td>
            <td>{singleClaim.patient_name}</td>
            <td>{singleClaim.diagnosis}</td>
            <td>{billItem.type}</td>
            <td>{billItem.invoice}</td>
            <td>{amountDisplay}</td>
          </tr>
          );
      });
    })}

  </tbody>
</table>
</div>
  )}
  export default BillTableTemp;


