"use client";

import React from "react";

interface SubmitModalProps {
  onClose: () => void;
  onSubmit: () => void;
}

export default function SubmitModal({ onClose, onSubmit }: SubmitModalProps) {
  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{ background: "rgba(0,0,0,0.5)", zIndex: 1050 }}
    >
      <div className="saras-card text-center p-4 p-md-5" style={{ maxWidth: "480px", width: "90%" }}>
        <div
          className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
          style={{ width: "64px", height: "64px", background: "#FBF4EA", color: "#DE9443" }}
        >
          <i className="fa-solid fa-triangle-exclamation fs-2"></i>
        </div>

        <h3 className="fw-bold fs-5 mb-3">Are you sure you want to submit the test?</h3>

        <div className="p-3 rounded-3 mb-4 text-start" style={{ background: "#FBF4EA", border: "1px solid #e8decf" }}>
          <div className="d-flex justify-content-between py-1 border-bottom">
            <span className="text-muted">Attempted Questions</span>
            <span className="fw-bold text-success">80</span>
          </div>
          <div className="d-flex justify-content-between py-1 border-bottom">
            <span className="text-muted">Not Attempted Questions</span>
            <span className="fw-bold text-danger">20</span>
          </div>
          <div className="d-flex justify-content-between py-1">
            <span className="text-muted">Marked for Review</span>
            <span className="fw-bold text-primary">10</span>
          </div>
        </div>

        <div className="d-flex gap-3 justify-content-center">
          <button className="saras-btn-outline w-50" onClick={onClose}>
            Continue Test
          </button>
          <button className="saras-btn-primary w-50" onClick={onSubmit}>
            Submit Test
          </button>
        </div>
      </div>
    </div>
  );
}
