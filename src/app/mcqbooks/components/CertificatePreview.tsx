"use client";

import React from "react";

interface CertificatePreviewProps {
  websiteLogo?: string;
  userPhoto?: string;
  userName?: string;
  testName?: string;
  score?: string;
  percentage?: string;
  rank?: string;
  totalAttempted?: string;
  timeTaken?: string;
  date?: string;
  certificateId?: string;
  qrCode?: string;
}

export default function CertificatePreview({
  websiteLogo = "/img/logo/logo.jpg",
  userPhoto = "/img/team/01.jpg",
  userName = "Rahul Sharma",
  testName = "Sanskrit Mock Test – 01",
  score = "85 / 100",
  percentage = "85%",
  rank = "#24",
  totalAttempted = "100/100",
  timeTaken = "01:10:25",
  date = "20 April 2026",
  certificateId = "SAM-2025-0430-00824",
}: CertificatePreviewProps) {
  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="container py-4" style={{ maxWidth: "840px" }}>
      <div className="saras-certificate-card text-center mb-4">
        {/* Certificate Header */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 border-bottom pb-3 gap-2">
          <div className="d-flex align-items-center gap-2 flex-wrap text-start">
            {websiteLogo && (
              <img
                src={websiteLogo}
                alt="Saraswatam Logo"
                style={{
                  height: "38px",
                  width: "auto",
                  objectFit: "contain",
                }}
              />
            )}
            <span className="fw-bold cert-brand-domain" style={{ color: "#DE9443" }}>
              saraswatam.com
            </span>
          </div>
          <div className="cert-seal">
            <i className="fa-solid fa-award"></i>
          </div>
        </div>

        <h1 className="fw-bold my-3 fs-2 text-dark font-serif cert-main-title" style={{ letterSpacing: "1px" }}>
          Certificate of Achievement
        </h1>

        {/* User Profile Photo */}
        <div className="d-flex justify-content-center my-3">
          {userPhoto ? (
            <img
              src={userPhoto}
              alt={userName}
              className="rounded-circle shadow-sm"
              style={{
                width: "88px",
                height: "88px",
                objectFit: "cover",
                border: "3.5px solid #DE9443",
                boxShadow: "0 4px 14px rgba(222, 148, 67, 0.2)",
              }}
            />
          ) : (
            <div
              className="rounded-circle d-flex align-items-center justify-content-center bg-light text-muted shadow-sm"
              style={{
                width: "88px",
                height: "88px",
                border: "3.5px solid #DE9443",
                fontSize: "36px",
              }}
            >
              <i className="fa-solid fa-user" style={{ color: "#DE9443" }}></i>
            </div>
          )}
        </div>

        <p className="text-muted italic mb-2">This is to certify that</p>

        {/* Student Name */}
        <div className="d-flex justify-content-center align-items-center mb-3">
          <h2 className="fw-bold m-0 fs-2 text-dark cert-user-name">{userName}</h2>
        </div>

        <p className="text-muted mb-3">has successfully completed</p>

        <h3 className="fw-bold mb-4 fs-4 cert-test-title" style={{ color: "#DE9443" }}>
          {testName}
        </h3>

        {/* Key Certificate Performance Metrics */}
        <div className="row justify-content-center g-2 g-sm-3 mb-4 text-center cert-metrics-row">
          <div className="col-4 px-1 px-sm-2">
            <div className="p-1.5 p-sm-2 rounded bg-light border h-100 d-flex flex-column justify-content-center">
              <span className="text-muted small d-block text-truncate cert-metric-label">Score</span>
              <span className="fw-bold fs-5 cert-metric-val">{score}</span>
            </div>
          </div>
          <div className="col-4 px-1 px-sm-2">
            <div className="p-1.5 p-sm-2 rounded bg-light border h-100 d-flex flex-column justify-content-center">
              <span className="text-muted small d-block text-truncate cert-metric-label">Percentage</span>
              <span className="fw-bold fs-5 text-success cert-metric-val">{percentage}</span>
            </div>
          </div>
          <div className="col-4 px-1 px-sm-2">
            <div className="p-1.5 p-sm-2 rounded bg-light border h-100 d-flex flex-column justify-content-center">
              <span className="text-muted small d-block text-truncate cert-metric-label">Rank</span>
              <span className="fw-bold fs-5 text-primary cert-metric-val">{rank}</span>
            </div>
          </div>
        </div>

        {/* Certificate Metadata Footer */}
        <div className="d-flex flex-wrap justify-content-between align-items-center border-top pt-3 text-muted small gap-2 cert-footer-meta">
          <div className="text-start">
            <div><strong>Total Attempted:</strong> {totalAttempted}</div>
            <div><strong>Date:</strong> {date}</div>
          </div>

          <div className="text-start text-sm-center">
            <div><strong>Time Taken:</strong> {timeTaken}</div>
            <div><strong>Certificate ID:</strong> {certificateId}</div>
          </div>

          <div className="text-end ms-auto ms-sm-0">
            <div
              className="p-1.5 p-sm-2 bg-white rounded border d-inline-block shadow-sm"
              style={{ width: "54px", height: "54px" }}
            >
              <i className="fa-solid fa-qrcode fs-2 text-dark"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Actions */}
      <div className="d-flex gap-3 justify-content-center no-print">
        <button
          className="saras-btn-primary px-5 py-3 fs-6"
          onClick={handleDownload}
        >
          <i className="fa-solid fa-download me-2"></i> Download Certificate
        </button>
      </div>
    </div>
  );
}
