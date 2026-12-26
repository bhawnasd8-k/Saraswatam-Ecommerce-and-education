"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import MyTestsTab from "./MyTestsTab";
import MyResultsTab from "./MyResultsTab";
import PerformanceAnalytics from "./PerformanceAnalytics";
import CertificatePreview from "./CertificatePreview";

interface StudentDashboardProps {
  onNavigate?: (view: string) => void;
}

export default function StudentDashboard({ onNavigate }: StudentDashboardProps) {
  const router = useRouter();

  const handleNav = (target: string) => {
    if (onNavigate) {
      onNavigate(target);
    } else {
      router.push(`/mcqbooks/${target}`);
    }
  };

  const [activeTab, setActiveTab] = useState<
    "dashboard" | "tests" | "results" | "performance" | "certificates"
  >("dashboard");

  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const sidebarMenu = [
    { id: "dashboard", label: "Dashboard", icon: "fa-solid fa-house" },
    { id: "tests", label: "My Tests", icon: "fa-solid fa-file-signature" },
    { id: "results", label: "My Results", icon: "fa-solid fa-chart-simple" },
    { id: "performance", label: "Performance", icon: "fa-solid fa-chart-line" },
    { id: "certificates", label: "Certificates", icon: "fa-solid fa-award" },
    { id: "logout", label: "Logout", icon: "fa-solid fa-right-from-bracket" },
  ];

  const recentTests = [
    { name: "Sanskrit Mock Test – 01", score: "85%", status: "View" },
    { name: "CTET Paper 1 Mock Test", score: "72%", status: "View" },
    { name: "English Grammar Test", score: "90%", status: "View" },
    { name: "UPSC Prelims Mock Test", score: "68%", status: "View" },
  ];

  const statCards = [
    { label: "Total Tests", val: "24", icon: "fa-solid fa-book", color: "#DE9443" },
    { label: "Tests Attempted", val: "18", icon: "fa-solid fa-pen-to-square", color: "#6c757d" },
    { label: "Average Score", val: "78%", icon: "fa-solid fa-file-circle-check", color: "#28a745" },
    { label: "Best Score", val: "95%", icon: "fa-solid fa-award", color: "#DE9443" },
    { label: "Rank", val: "#24", icon: "fa-solid fa-trophy", color: "#DE9443" },
    { label: "Certificates", val: "6", icon: "fa-solid fa-certificate", color: "#28a745" },
  ];

  return (
    <div className="container py-3">
      {/* Mobile Top Navigation Header with Toggle Button */}
      <div className="d-flex d-md-none align-items-center mb-3 p-2.5 p-sm-3 bg-white rounded-3 border shadow-sm">
        <button
          className="saras-btn-primary d-inline-flex align-items-center justify-content-center gap-2 py-2 px-3 w-100"
          onClick={() => setShowMobileMenu(true)}
          style={{ borderRadius: "10px", fontSize: "14px" }}
        >
          <i className="fa-solid fa-bars-staggered"></i>
          <span>Dashboard Menu</span>
        </button>
      </div>

      {/* Mobile Backdrop Overlay */}
      {showMobileMenu && (
        <div
          className="dash-sidebar-backdrop d-md-none"
          onClick={() => setShowMobileMenu(false)}
        ></div>
      )}

      <div className="row g-4">
        {/* Left Solid Orange Sidebar (Desktop Sticky + Mobile Slide-over Drawer) */}
        <div className="col-lg-3 col-md-4">
          <div className={`dash-sidebar-orange ${showMobileMenu ? "mobile-open" : ""}`}>
            {/* Brand Header & Mobile Close Button */}
            <div className="d-flex justify-content-between align-items-center dash-brand-logo mb-4">
              <div className="d-flex align-items-center gap-2">
                <i className="fa-solid fa-book-open"></i>
                <span>saraswatam</span>
              </div>
              <button
                className="btn text-white p-0 d-md-none fs-4"
                onClick={() => setShowMobileMenu(false)}
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            {/* Sidebar Menu List */}
            <div className="dash-orange-menu">
              {sidebarMenu.map((item) => (
                <div
                  key={item.id}
                  className={`dash-orange-menu-item ${
                    activeTab === item.id ? "active" : ""
                  }`}
                  onClick={() => {
                    setShowMobileMenu(false);
                    if (item.id === "logout") {
                      handleNav("home");
                    } else {
                      setActiveTab(item.id as "dashboard" | "tests" | "results" | "performance" | "certificates");
                    }
                  }}
                >
                  <i className={item.icon} style={{ width: "20px" }}></i>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Dashboard Content Area */}
        <div className="col-lg-9 col-md-8">
          {activeTab === "dashboard" && (
            <div>
              <h2 className="fw-bold mb-4 fs-3">Welcome, Rahul 👋</h2>

              <div className="row g-4">
                {/* 6 Key Stat Cards Grid */}
                <div className="col-lg-7">
                  <div className="row g-3">
                    {statCards.map((st, idx) => (
                      <div className="col-4 col-sm-4" key={idx}>
                        <div className="saras-card p-3 text-center h-100 d-flex flex-column justify-content-between">
                          <div
                            className="rounded-3 mx-auto mb-2 d-flex align-items-center justify-content-center"
                            style={{
                              width: "42px",
                              height: "42px",
                              background: "#FBF4EA",
                              color: st.color,
                            }}
                          >
                            <i className={`${st.icon} fs-5`}></i>
                          </div>
                          <span className="text-muted d-block mb-2" style={{ fontSize: "12px", fontWeight: 600 }}>
                            {st.label}
                          </span>
                          <h3 className="fw-bold m-0 fs-4 text-dark">{st.val}</h3>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Recent Tests Panel */}
                <div className="col-lg-5">
                  <div className="saras-card p-4 h-100 d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="fw-bold mb-3 fs-6">Recent Tests</h5>

                      <div className="d-flex flex-column gap-3 mb-4">
                        {recentTests.map((t, idx) => (
                          <div
                            key={idx}
                            className="d-flex justify-content-between align-items-center p-2 rounded border"
                            style={{ background: "#FAFAFA" }}
                          >
                            <div>
                              <span className="fw-semibold d-block" style={{ fontSize: "13px" }}>
                                {t.name}
                              </span>
                            </div>

                            <div className="d-flex align-items-center gap-2">
                              <span className="badge bg-light text-dark border px-2 py-1" style={{ fontSize: "12px" }}>
                                {t.score}
                              </span>
                              <button
                                className="saras-btn-outline py-1 px-2 btn-sm"
                                style={{ fontSize: "12px" }}
                                onClick={() => handleNav("result")}
                              >
                                View
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      className="saras-btn-primary w-100 py-3 fs-6 fw-bold"
                      onClick={() => setActiveTab("tests")}
                    >
                      View All Tests
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "tests" && <MyTestsTab onNavigate={handleNav} />}
          {activeTab === "results" && <MyResultsTab onNavigate={handleNav} />}
          {activeTab === "performance" && <PerformanceAnalytics />}
          {activeTab === "certificates" && <CertificatePreview />}
        </div>
      </div>
    </div>
  );
}
