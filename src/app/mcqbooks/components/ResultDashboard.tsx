"use client";

import React from "react";
import { useRouter } from "next/navigation";

interface ResultDashboardProps {
  onNavigate?: (view: string) => void;
}

export default function ResultDashboard({ onNavigate }: ResultDashboardProps) {
  const router = useRouter();

  const handleNav = (target: string) => {
    if (onNavigate) {
      onNavigate(target);
    } else {
      router.push(`/mcqbooks/${target}`);
    }
  };
  return (
    <div className="container py-4" style={{ maxWidth: "780px" }}>
      <div className="saras-card text-center p-4 p-md-5 mb-4">
        <h2 className="fw-bold mb-1 fs-3">Result Summary</h2>
        <h4 className="fw-semibold text-success fs-5 mb-3">Great Job, Rahul! 🎉</h4>
        <p className="text-muted small mb-4">You have completed the Sanskrit Mock Test – 01 successfully.</p>

        {/* Circular Score */}
        <div className="score-circle-wrapper mb-4">
          <span className="score-circle-num">85</span>
          <span className="text-muted small font-semibold">/ 100 Marks</span>
        </div>

        {/* Metrics Grid */}
        <div className="row g-3 text-start mb-4">
          <div className="col-sm-4 col-6">
            <div className="p-3 rounded-3 border" style={{ background: "#FBF4EA" }}>
              <span className="text-muted small d-block">Total Marks</span>
              <span className="fw-bold fs-5">100</span>
            </div>
          </div>
          <div className="col-sm-4 col-6">
            <div className="p-3 rounded-3 border" style={{ background: "#FBF4EA" }}>
              <span className="text-muted small d-block">Obtained Marks</span>
              <span className="fw-bold fs-5 text-warning" style={{ color: "#DE9443" }}>85</span>
            </div>
          </div>
          <div className="col-sm-4 col-6">
            <div className="p-3 rounded-3 border" style={{ background: "#FBF4EA" }}>
              <span className="text-muted small d-block">Correct Answers</span>
              <span className="fw-bold fs-5 text-success">72</span>
            </div>
          </div>
          <div className="col-sm-4 col-6">
            <div className="p-3 rounded-3 border" style={{ background: "#FBF4EA" }}>
              <span className="text-muted small d-block">Wrong Answers</span>
              <span className="fw-bold fs-5 text-danger">8</span>
            </div>
          </div>
          <div className="col-sm-4 col-6">
            <div className="p-3 rounded-3 border" style={{ background: "#FBF4EA" }}>
              <span className="text-muted small d-block">Skipped Answers</span>
              <span className="fw-bold fs-5 text-secondary">20</span>
            </div>
          </div>
          <div className="col-sm-4 col-6">
            <div className="p-3 rounded-3 border" style={{ background: "#FBF4EA" }}>
              <span className="text-muted small d-block">Time Taken</span>
              <span className="fw-bold fs-5">01:10:25</span>
            </div>
          </div>
        </div>

        {/* Key Ratios Grid */}
        <div className="row g-3 text-center mb-4 pt-3 border-top">
          <div className="col-3">
            <span className="d-block text-muted small">Percentage</span>
            <span className="fw-bold fs-5" style={{ color: "#DE9443" }}>85%</span>
          </div>
          <div className="col-3">
            <span className="d-block text-muted small">Accuracy</span>
            <span className="fw-bold fs-5 text-success">89%</span>
          </div>
          <div className="col-3">
            <span className="d-block text-muted small">Percentile</span>
            <span className="fw-bold fs-5 text-primary">92.45</span>
          </div>
          <div className="col-3">
            <span className="d-block text-muted small">Rank</span>
            <span className="fw-bold fs-5 text-dark">#24</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="d-flex gap-3 justify-content-center">
          <button className="saras-btn-primary px-4 py-2" onClick={() => handleNav("solutions")}>
            View Solutions
          </button>
          <button className="saras-btn-outline px-4 py-2" onClick={() => handleNav("dashboard")}>
            Student Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
