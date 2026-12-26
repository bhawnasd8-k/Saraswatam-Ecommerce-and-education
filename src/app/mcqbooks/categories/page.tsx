"use client";

import React, { useState } from "react";
import Link from "next/link";
import Breadcrumb from "@/app/components/common/Breadcrumb";
import "../mcq.css";

const allCategoriesData = [
  {
    id: "competitive",
    title: "Competitive Exams",
    subtitle: "CTET, DSSSB, UPSC, UGC NET, SSC, Railway & More",
    icon: "fa-solid fa-trophy",
    color: "#DE9443",
    testsCount: "120+ Tests Available",
    subcategories: ["UPSC Prelims", "SSC CGL / CHSL", "Banking PO & Clerk", "Railway RRB", "Defence Exams", "Teaching Exams"],
  },
  {
    id: "school",
    title: "School Students",
    subtitle: "Class 1 - 12 (CBSE, ICSE & State Boards)",
    icon: "fa-solid fa-graduation-cap",
    color: "#3B82F6",
    testsCount: "85+ Tests Available",
    subcategories: ["Class 1-5 Primary", "Class 6-8 Middle School", "Class 9-10 Board Prep", "Class 11-12 Board & Entrance"],
  },
  {
    id: "sanskrit",
    title: "Sanskrit Special",
    subtitle: "Sanskrit Vyakaran, Sahitya & Competition Tests",
    icon: "fa-solid fa-om",
    color: "#8B5CF6",
    testsCount: "60+ Tests Available",
    subcategories: ["Sanskrit Grammar", "Vyakaran & Bhasha", "Shastri & Acharya Prep", "TGT/PGT Sanskrit"],
  },
  {
    id: "teachers",
    title: "Teacher Recruitment & Training",
    subtitle: "CTET, State TETs, TGT, PGT & B.Ed Entrance",
    icon: "fa-solid fa-chalkboard-user",
    color: "#10B981",
    testsCount: "95+ Tests Available",
    subcategories: ["CTET Paper 1 & 2", "UPTET / REET", "DSSSB TGT / PGT", "KVS / NVS Recruitment"],
  },
  {
    id: "college",
    title: "College & Higher Education",
    subtitle: "UG, PG, Entrance & Semester Practice Tests",
    icon: "fa-solid fa-building-columns",
    color: "#EC4899",
    testsCount: "45+ Tests Available",
    subcategories: ["CUET UG / PG", "Semester Exam MCQs", "Subject General Tests", "Aptitude & Reasoning"],
  },
  {
    id: "general-knowledge",
    title: "General Knowledge & Current Affairs",
    subtitle: "Daily & Monthly GK, National & International Events",
    icon: "fa-solid fa-globe",
    color: "#F59E0B",
    testsCount: "150+ Tests Available",
    subcategories: ["Daily GK Quiz", "Monthly Current Affairs", "Indian History & Polity", "Geography & Science"],
  },
  {
    id: "english",
    title: "English Language & Grammar",
    subtitle: "Vocabulary, Grammar Rules, Comprehension & Verbal",
    icon: "fa-solid fa-book-open-reader",
    color: "#6366F1",
    testsCount: "50+ Tests Available",
    subcategories: ["Grammar Fundamentals", "Error Spotting", "Synonyms & Antonyms", "Reading Comprehension"],
  },
  {
    id: "mathematics",
    title: "Mathematics & Quantitative Aptitude",
    subtitle: "Basic Math, Algebra, Geometry & Data Interpretation",
    icon: "fa-solid fa-calculator",
    color: "#EF4444",
    testsCount: "70+ Tests Available",
    subcategories: ["Arithmetic", "Speed Math", "Data Interpretation", "Logical Reasoning"],
  },
];

export default function AllCategoriesPage() {
  const [searchFilter, setSearchFilter] = useState("");

  const filteredCategories = allCategoriesData.filter(
    (cat) =>
      cat.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      cat.subtitle.toLowerCase().includes(searchFilter.toLowerCase()) ||
      cat.subcategories.some((sub) => sub.toLowerCase().includes(searchFilter.toLowerCase()))
  );

  return (
    <>
      <Breadcrumb
        title="Test Categories"
        items={[
          { label: "MCQ Test Series", href: "/mcqbooks" },
          { label: "Categories" },
        ]}
      />
      <div className="mcq-platform-wrapper">
        <main className="py-4">
        <div className="container">
          {/* Header Banner */}
          <div className="mcq-hero-container mb-4 text-center py-4">
            <span
              className="badge rounded-pill px-3 py-2 mb-2"
              style={{ backgroundColor: "rgba(222, 148, 67, 0.15)", color: "#DE9443", fontSize: "13px" }}
            >
              📚 COMPLETE CATEGORY DIRECTORY
            </span>
            <h1 className="fw-bold mb-2 text-dark" style={{ fontSize: "32px" }}>
              Explore All <span style={{ color: "#DE9443" }}>Categories</span>
            </h1>
            <p className="text-secondary mx-auto mb-4" style={{ maxWidth: "650px", fontSize: "15px" }}>
              Browse through our comprehensive collection of MCQ test series, mock exams, and study materials organized by subject and exam type.
            </p>

            {/* Category Search Filter */}
            <div className="hero-search-box mx-auto" style={{ maxWidth: "550px" }}>
              <i className="fa-solid fa-magnifying-glass text-muted fs-6"></i>
              <input
                type="text"
                placeholder="Search category or exam name (e.g. UPSC, Sanskrit, CTET)..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
              />
              {searchFilter && (
                <button
                  type="button"
                  className="btn btn-sm btn-link text-muted text-decoration-none"
                  onClick={() => setSearchFilter("")}
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Categories Grid */}
          <div className="row g-4 mb-5">
            {filteredCategories.length > 0 ? (
              filteredCategories.map((cat) => (
                <div className="col-lg-6" key={cat.id}>
                  <div
                    className="p-4 rounded-4 bg-white border h-100 shadow-sm d-flex flex-column justify-content-between"
                    style={{
                      transition: "transform 0.25s ease, box-shadow 0.25s ease",
                      border: "1.5px solid #E2E8F0",
                    }}
                  >
                    <div>
                      <div className="d-flex align-items-center gap-3 mb-3">
                        <div
                          className="rounded-3 d-flex align-items-center justify-content-center"
                          style={{
                            width: "54px",
                            height: "54px",
                            backgroundColor: `${cat.color}15`,
                            color: cat.color,
                            fontSize: "22px",
                            flexShrink: 0,
                          }}
                        >
                          <i className={cat.icon}></i>
                        </div>

                        <div>
                          <h3 className="fw-bold fs-5 m-0 text-dark">{cat.title}</h3>
                          <span className="text-muted small">{cat.subtitle}</span>
                        </div>
                      </div>

                      <span
                        className="badge rounded-pill mb-3"
                        style={{ backgroundColor: "#F1F5F9", color: "#475569", fontSize: "12px", fontWeight: "600" }}
                      >
                        {cat.testsCount}
                      </span>

                      {/* Subcategories tags */}
                      <div className="d-flex flex-wrap gap-2 mb-4">
                        {cat.subcategories.map((sub, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-2 small text-secondary bg-light border"
                            style={{ fontSize: "12px" }}
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Link
                        href={`/mcqbooks/listing?category=${cat.id}`}
                        className="saras-btn-primary w-100 text-center text-decoration-none d-block"
                      >
                        Explore Tests in {cat.title} →
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <i className="fa-solid fa-folder-open text-muted fs-1 mb-3"></i>
                <h4>No categories match &quot;{searchFilter}&quot;</h4>
                <p className="text-muted">Try searching with a different keyword like &quot;UPSC&quot;, &quot;Sanskrit&quot;, or &quot;School&quot;.</p>
                <button className="saras-btn-outline mt-2" onClick={() => setSearchFilter("")}>
                  Reset Search
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
    </>
  );
}
