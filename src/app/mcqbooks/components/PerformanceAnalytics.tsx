"use client";

import React from "react";

export default function PerformanceAnalytics() {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold m-0">Performance Analytics</h3>
          <p className="text-muted small m-0">Detailed insights on your test scores and accuracy</p>
        </div>
        <select className="form-select form-select-sm" style={{ width: "auto" }}>
          <option>Weekly Progress</option>
          <option>Monthly Progress</option>
        </select>
      </div>

      {/* Charts Grid */}
      <div className="row g-4 mb-4">
        {/* Score Trend SVG Line Chart */}
        <div className="col-lg-7">
          <div className="saras-card p-4 h-100">
            <h5 className="fw-bold fs-6 mb-3">Score Trend</h5>
            <div className="p-3 bg-light rounded-3 text-center mb-3 position-relative" style={{ height: "200px" }}>
              <svg width="100%" height="180" viewBox="0 0 500 180" preserveAspectRatio="none">
                {/* Grid Lines */}
                <line x1="0" y1="30" x2="500" y2="30" stroke="#e0e0e0" strokeDasharray="4" />
                <line x1="0" y1="80" x2="500" y2="80" stroke="#e0e0e0" strokeDasharray="4" />
                <line x1="0" y1="130" x2="500" y2="130" stroke="#e0e0e0" strokeDasharray="4" />

                {/* Score Trend Line */}
                <polyline
                  fill="none"
                  stroke="#DE9443"
                  strokeWidth="4"
                  points="20,130 90,90 160,110 230,50 300,70 370,30 440,60"
                />

                {/* Data Points */}
                <circle cx="20" cy="130" r="5" fill="#DE9443" />
                <circle cx="90" cy="90" r="5" fill="#DE9443" />
                <circle cx="160" cy="110" r="5" fill="#DE9443" />
                <circle cx="230" cy="50" r="5" fill="#DE9443" />
                <circle cx="300" cy="70" r="5" fill="#DE9443" />
                <circle cx="370" cy="30" r="5" fill="#DE9443" />
                <circle cx="440" cy="60" r="5" fill="#DE9443" />
              </svg>
              <div className="d-flex justify-content-between text-muted small px-2 mt-1">
                <span>14 Apr</span>
                <span>15 Apr</span>
                <span>16 Apr</span>
                <span>17 Apr</span>
                <span>18 Apr</span>
                <span>19 Apr</span>
                <span>20 Apr</span>
              </div>
            </div>
          </div>
        </div>

        {/* Subject Performance Donut Chart */}
        <div className="col-lg-5">
          <div className="saras-card p-4 h-100">
            <h5 className="fw-bold fs-6 mb-3">Subject Performance</h5>
            <div className="d-flex align-items-center justify-content-center my-3">
              <div
                className="rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  width: "140px",
                  height: "140px",
                  background: "conic-gradient(#DE9443 0% 40%, #28a745 40% 60%, #0d6efd 60% 80%, #ffc107 80% 100%)",
                }}
              >
                <div
                  className="rounded-circle bg-white d-flex align-items-center justify-content-center"
                  style={{ width: "90px", height: "90px" }}
                >
                  <span className="fw-bold text-dark fs-6">78% Avg</span>
                </div>
              </div>
            </div>

            <div className="row g-2 text-muted small">
              <div className="col-6 d-flex align-items-center gap-2">
                <span className="badge p-1 bg-warning" style={{ background: "#DE9443" }}> </span>
                Sanskrit (40%)
              </div>
              <div className="col-6 d-flex align-items-center gap-2">
                <span className="badge p-1 bg-success"> </span>
                Hindi (20%)
              </div>
              <div className="col-6 d-flex align-items-center gap-2">
                <span className="badge p-1 bg-primary"> </span>
                English (20%)
              </div>
              <div className="col-6 d-flex align-items-center gap-2">
                <span className="badge p-1 bg-secondary"> </span>
                General Studies (20%)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="row g-3 mb-4">
        <div className="col-sm-3 col-6">
          <div className="saras-card p-3 text-center">
            <span className="text-muted small d-block mb-1">Average Score</span>
            <h4 className="fw-bold m-0" style={{ color: "#DE9443" }}>78%</h4>
          </div>
        </div>
        <div className="col-sm-3 col-6">
          <div className="saras-card p-3 text-center">
            <span className="text-muted small d-block mb-1">Accuracy</span>
            <h4 className="fw-bold m-0 text-success">82%</h4>
          </div>
        </div>
        <div className="col-sm-3 col-6">
          <div className="saras-card p-3 text-center">
            <span className="text-muted small d-block mb-1">Tests Attempted</span>
            <h4 className="fw-bold m-0 text-primary">18</h4>
          </div>
        </div>
        <div className="col-sm-3 col-6">
          <div className="saras-card p-3 text-center">
            <span className="text-muted small d-block mb-1">Best Score</span>
            <h4 className="fw-bold m-0 text-warning">95%</h4>
          </div>
        </div>
      </div>

      {/* Strong & Weak Topics */}
      <div className="row g-4">
        <div className="col-md-6">
          <div className="saras-card p-4">
            <h5 className="fw-bold fs-6 mb-3 text-success">
              <i className="fa-solid fa-circle-check me-2"></i> Strong Topics
            </h5>
            <ul className="list-unstyled m-0 d-flex flex-column gap-2">
              <li className="d-flex justify-content-between p-2 rounded bg-light">
                <span>Sanskrit Literature</span>
                <span className="fw-bold text-success">92%</span>
              </li>
              <li className="d-flex justify-content-between p-2 rounded bg-light">
                <span>Vyakaran & Samas</span>
                <span className="fw-bold text-success">88%</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="col-md-6">
          <div className="saras-card p-4">
            <h5 className="fw-bold fs-6 mb-3 text-danger">
              <i className="fa-solid fa-triangle-exclamation me-2"></i> Focus Areas (Weak Topics)
            </h5>
            <ul className="list-unstyled m-0 d-flex flex-column gap-2">
              <li className="d-flex justify-content-between p-2 rounded bg-light">
                <span>Sandhi Rules</span>
                <span className="fw-bold text-danger">58%</span>
              </li>
              <li className="d-flex justify-content-between p-2 rounded bg-light">
                <span>General Studies History</span>
                <span className="fw-bold text-danger">62%</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
