"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface McqHomePageProps {
  onNavigate?: (view: string) => void;
}

export default function McqHomePage({ onNavigate }: McqHomePageProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleNav = (target: string) => {
    if (onNavigate) {
      onNavigate(target);
    } else {
      router.push(`/mcqbooks/${target === "home" ? "" : target}`);
    }
  };

  const topCategories = [
    {
      id: "school",
      title: "School Students",
      subtitle: "Class 1 - 12",
      icon: "fa-solid fa-graduation-cap",
    },
    {
      id: "competitive",
      title: "Competitive Exams",
      subtitle: "CTET, DSSSB, UPSC, UGC NET & More",
      icon: "fa-solid fa-trophy",
    },
    {
      id: "sanskrit",
      title: "Sanskrit",
      subtitle: "All Levels",
      icon: "fa-solid fa-om",
    },
    {
      id: "teachers",
      title: "Teachers",
      subtitle: "Exams & Training",
      icon: "fa-solid fa-chalkboard-user",
    },
    {
      id: "college",
      title: "College Students",
      subtitle: "UG, PG & More",
      icon: "fa-solid fa-building-columns",
    },
  ];

  const statistics = [
    { label: "10,000+", desc: "Tests", icon: "fa-solid fa-file-signature" },
    { label: "5,00,000+", desc: "Students", icon: "fa-solid fa-users" },
    { label: "50+", desc: "Subjects", icon: "fa-solid fa-book-bookmark" },
    { label: "95%", desc: "Success Rate", icon: "fa-solid fa-award" },
  ];

  const popularTests = [
    {
      id: 1,
      name: "Sanskrit Mock Test Series",
      questions: "100 Questions",
      marks: "150 Marks",
      duration: "120 Min",
      price: "Free",
      isFree: true,
    },
    {
      id: 2,
      name: "CTET Paper 1 Mock Test",
      questions: "150 Questions",
      marks: "150 Marks",
      duration: "120 Min",
      price: "₹199",
      isFree: false,
    },
    {
      id: 3,
      name: "UPSC Prelims Mock Test",
      questions: "100 Questions",
      marks: "200 Marks",
      duration: "120 Min",
      price: "₹299",
      isFree: false,
    },
    {
      id: 4,
      name: "English Grammar Test",
      questions: "50 Questions",
      marks: "50 Marks",
      duration: "60 Min",
      price: "Free",
      isFree: true,
    },
  ];

  return (
    <div className="container py-4">
      {/* Compact Hero Section */}

      <div className="mcq-hero-container mb-4">
        <div className="row align-items-center g-3">
          <div className="col-lg-7">
            <h1 className="fw-bold mb-1 text-dark" style={{ fontSize: "28px" }}>
              Prepare. Practice. Perform.
            </h1>
            <h2 className="fw-bold mb-2" style={{ fontSize: "26px", color: "#DE9443" }}>
              Succeed with <span style={{ color: "#DE9443" }}>Saraswatam</span>
            </h2>
            <p className="text-secondary mb-3 small" style={{ lineHeight: "1.5" }}>
              India&apos;s most trusted platform for MCQ Test Series for Sanskrit, Hindi,
              English, Competitive Exams and School Examinations.
            </p>

            {/* Search Bar */}
            <div className="hero-search-box mb-3">
              <i className="fa-solid fa-magnifying-glass text-muted fs-6"></i>
              <input
                type="text"
                placeholder="Search for tests, subjects or exams..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                className="saras-btn-primary"
                onClick={() => handleNav("listing")}
              >
                Search
              </button>
            </div>

            {/* Features */}
            <div className="d-flex flex-wrap gap-2">
              <div className="floating-feature-tag" style={{ padding: "6px 12px", fontSize: "12px" }}>
                <i className="fa-solid fa-circle-check text-success"></i>
                <span>Live Tests</span>
              </div>
              <div className="floating-feature-tag" style={{ padding: "6px 12px", fontSize: "12px" }}>
                <i className="fa-solid fa-file-alt text-primary"></i>
                <span>Detailed Solutions</span>
              </div>
              <div className="floating-feature-tag" style={{ padding: "6px 12px", fontSize: "12px" }}>
                <i className="fa-solid fa-chart-line" style={{ color: "#DE9443" }}></i>
                <span>Performance Analytics</span>
              </div>
            </div>
          </div>

          <div className="col-lg-5 text-center position-relative">
            <div className="p-1">
              <Image
                src="/img/bannerss/girlslogo.png"
                alt="Saraswatam MCQ Test Series"
                width={400}
                height={320}
                className="img-fluid rounded-3 w-100 h-auto"
                style={{ objectFit: "contain", maxHeight: "300px" }}
                priority
              />
            </div>
          </div>
        </div>
      </div>


      {/* Top Categories */}
      <div className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3 className="fw-bold m-0">Top Categories</h3>
            <p className="text-muted small m-0">Explore specialized test series</p>
          </div>
          <button
            className="saras-btn-outline"
            onClick={() => handleNav("categories")}
          >
            View All
          </button>
        </div>

        <div className="row g-3">
          {topCategories.map((cat) => (
            <div className="col-lg col-md-4 col-sm-6" key={cat.id}>
              <div
                className="category-item-card"
                onClick={() => handleNav(`categories`)}
              >
                <div className="category-icon-wrapper">
                  <i className={cat.icon}></i>
                </div>
                <h5 className="fw-bold fs-6 mb-1">{cat.title}</h5>
                <span className="text-muted small">{cat.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics Section */}
      <div className="mb-5">
        <div className="row g-3">
          {statistics.map((stat, idx) => (
            <div className="col-md-3 col-sm-6" key={idx}>
              <div className="stat-box">
                <div className="stat-icon">
                  <i className={stat.icon}></i>
                </div>
                <div>
                  <h3 className="fw-bold m-0 fs-4">{stat.label}</h3>
                  <span className="text-muted small">{stat.desc}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Test Series */}
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3 className="fw-bold m-0">Popular Test Series</h3>
            <p className="text-muted small m-0">Curated tests for exam readiness</p>
          </div>
          <button
            className="saras-btn-outline"
            onClick={() => handleNav("listing")}
          >
            View All
          </button>
        </div>

        <div className="row g-4">
          {popularTests.map((test) => (
            <div className="col-lg-3 col-md-6" key={test.id}>
              <div className="popular-test-card">
                <div>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold fs-6 m-0 me-2">{test.name}</h5>
                    <span
                      className={
                        test.isFree ? "saras-badge-free" : "saras-badge-price"
                      }
                    >
                      {test.price}
                    </span>
                  </div>

                  <ul className="test-meta-list">
                    <li>
                      <i className="fa-regular fa-file-lines text-warning"></i>
                      <span>{test.questions}</span>
                    </li>
                    <li>
                      <i className="fa-solid fa-award text-warning"></i>
                      <span>{test.marks}</span>
                    </li>
                    <li>
                      <i className="fa-regular fa-clock text-warning"></i>
                      <span>{test.duration}</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-3">
                  <button
                    className="saras-btn-primary w-100"
                    onClick={() => handleNav(test.isFree ? "instructions" : "detail")}
                  >
                    {test.isFree ? "Start Test" : "View Details"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
