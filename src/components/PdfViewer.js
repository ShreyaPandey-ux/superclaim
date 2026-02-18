import React, { useState } from "react";
import "./PdfViewer.css";

function PDFViewer({ pageNumber, documents = [] }) {
  // default to empty array
  const [visible, setVisible] = useState(true);

  const toggleViewer = () => setVisible(!visible);

  return (
    <div className="pdf-container">
      <div className="pdf-header">
        <h2 className="pdf-title">Document Details</h2>
        <button onClick={toggleViewer} className="toggle-btn">
          {visible ? "Hide" : "Show"}
        </button>
      </div>

      {visible && (
        <div className="pdf-content">
          <p className="pdf-page">
            Showing {documents.length} document{documents.length !== 1 && "s"}
          </p>

          <div className="pdf-box">
            {documents.length === 0 ? (
              <p className="pdf-text">No documents available</p>
            ) : (
              documents.map((doc, index) => (
                <div key={index} className="pdf-item">
                  <p>
                    <strong>Page:</strong> {doc.page}
                  </p>
                  <p>
                    <strong>Type:</strong> {doc.type}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default PDFViewer;
