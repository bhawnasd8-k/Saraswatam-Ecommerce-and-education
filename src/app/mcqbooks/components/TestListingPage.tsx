"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

interface TestListingPageProps {
  onNavigate?: (view: string) => void;
}

export default function TestListingPage({ onNavigate }: TestListingPageProps) {
  const router = useRouter();

  const handleNav = (target: string) => {
    if (onNavigate) {
      onNavigate(target);
    } else {
      router.push(`/mcqbooks/${target}`);
    }
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedSubject, setSelectedSubject] = useState("All Subjects");
  const [selectedExamType, setSelectedExamType] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All Languages");
  const [selectedDuration, setSelectedDuration] = useState("Any Duration");
  const [selectedSort, setSelectedSort] = useState("Latest");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [wishlistedIds, setWishlistedIds] = useState<number[]>([]);

  const filterRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const targetNode = event.target as Node;
      if (
        filterRef.current &&
        !filterRef.current.contains(targetNode) &&
        sortRef.current &&
        !sortRef.current.contains(targetNode)
      ) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleWishlist = (id: number) => {
    setWishlistedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const categoryOptions = [
    "All Categories",
    "Competitive Exams",
    "Government Exams",
    "School Exams",
    "Entrance Exams",
    "Other",
  ];

  const subjectOptions = [
    "All Subjects",
    "Mathematics",
    "Reasoning",
    "General Knowledge",
    "English",
    "Science",
  ];

  const languageOptions = [
    "All Languages",
    "English",
    "Hindi",
    "Hindi + English",
  ];

  const durationOptions = [
    "Any Duration",
    "Under 30 Minutes",
    "30–60 Minutes",
    "1–2 Hours",
    "2+ Hours",
  ];

  const sortOptions = ["Latest", "Popular", "High Marks"];

  const testListings = [
    {
      id: 1,
      title: "Sanskrit Mock Test – 01",
      badge: "Free",
      isFree: true,
      questions: "100 Q",
      marks: "100 Marks",
      duration: "100 Min",
      language: "Hindi / Sanskrit",
      price: "Free",
    },
    {
      id: 2,
      title: "CTET Paper 1 Mock Test – 01",
      badge: "Paid",
      isFree: false,
      questions: "150 Q",
      marks: "150 Marks",
      duration: "120 Min",
      language: "Hindi / English",
      price: "₹199",
    },
    {
      id: 3,
      title: "DSSSB TGT Sanskrit Mock Test",
      badge: "Paid",
      isFree: false,
      questions: "200 Q",
      marks: "200 Marks",
      duration: "120 Min",
      language: "Hindi / Sanskrit",
      price: "₹149",
    },
    {
      id: 4,
      title: "UPSC Prelims Mock Test – 01",
      badge: "Paid",
      isFree: false,
      questions: "100 Q",
      marks: "200 Marks",
      duration: "120 Min",
      language: "English / Hindi",
      price: "₹299",
    },
    {
      id: 5,
      title: "UGC NET Sanskrit Mock Test",
      badge: "Paid",
      isFree: false,
      questions: "150 Q",
      marks: "300 Marks",
      duration: "180 Min",
      language: "Hindi / Sanskrit",
      price: "₹199",
    },
  ];

  const renderCustomDropdown = (
    id: string,
    label: string,
    options: string[],
    currentValue: string,
    onSelect: (val: string) => void
  ) => {
    const isOpen = openDropdown === id;
    return (
      <div className="filter-group mb-3 position-relative">
        <label className="fw-semibold text-muted mb-2 d-block" style={{ fontSize: "13px" }}>
          {label}
        </label>
        <button
          type="button"
          className="w-100 d-flex align-items-center justify-content-between px-3"
          onClick={(e) => {
            e.stopPropagation();
            setOpenDropdown(isOpen ? null : id);
          }}
          style={{
            height: "48px",
            borderRadius: "10px",
            border: isOpen ? "1.5px solid #DE9443" : "1.5px solid #E8DECF",
            fontSize: "14px",
            fontWeight: 500,
            color: "#2D2B2A",
            cursor: "pointer",
            backgroundColor: "#FFFDF9",
            boxShadow: isOpen ? "0 0 0 3px rgba(222, 148, 67, 0.15)" : "none",
            transition: "all 0.2s ease",
          }}
        >
          <span className="text-truncate me-2">{currentValue}</span>
          <i
            className="fa-solid fa-chevron-down flex-shrink-0"
            style={{
              color: "#DE9443",
              fontSize: "12px",
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s ease",
            }}
          ></i>
        </button>

        {isOpen && (
          <div
            className="position-absolute start-0 end-0 bg-white py-1"
            style={{
              top: "calc(100% + 4px)",
              zIndex: 1050,
              borderRadius: "12px",
              border: "1.5px solid #E8DECF",
              maxHeight: "220px",
              overflowY: "auto",
              boxShadow: "0 8px 24px rgba(222, 148, 67, 0.18)",
            }}
          >
            {options.map((opt) => {
              const isSelected = opt === currentValue;
              return (
                <div
                  key={opt}
                  className="d-flex align-items-center justify-content-between px-3 py-2 text-start"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(opt);
                    setOpenDropdown(null);
                  }}
                  style={{
                    fontSize: "14px",
                    fontWeight: isSelected ? 600 : 400,
                    color: isSelected ? "#DE9443" : "#2D2B2A",
                    backgroundColor: isSelected ? "#FBF4EA" : "transparent",
                    cursor: "pointer",
                    transition: "background-color 0.15s ease",
                    minHeight: "42px",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.backgroundColor = "#FBF4EA";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }
                  }}
                >
                  <span className="text-truncate me-2">{opt}</span>
                  {isSelected && (
                    <i className="fa-solid fa-check fs-6" style={{ color: "#DE9443" }}></i>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderCustomSortDropdown = () => {
    const isSortOpen = openDropdown === "sort";
    return (
      <div className="position-relative ms-auto" ref={sortRef}>
        <button
          type="button"
          className="d-flex align-items-center justify-content-between bg-white px-3"
          onClick={(e) => {
            e.stopPropagation();
            setOpenDropdown(isSortOpen ? null : "sort");
          }}
          style={{
            height: "48px",
            borderRadius: "12px",
            border: isSortOpen ? "1.5px solid #DE9443" : "1.5px solid #E8DECF",
            backgroundColor: "#FFFFFF",
            boxShadow: isSortOpen
              ? "0 0 0 3px rgba(222, 148, 67, 0.15)"
              : "0 2px 8px rgba(0, 0, 0, 0.04)",
            fontSize: "14px",
            fontWeight: 500,
            color: "#2D2B2A",
            cursor: "pointer",
            whiteSpace: "nowrap",
            transition: "all 0.2s ease",
            minWidth: "210px",
          }}
        >
          <div className="d-flex align-items-center gap-2">
            <i
              className="fa-solid fa-arrow-down-wide-short fs-6"
              style={{ color: "#DE9443" }}
            ></i>
            <span>
              <span className="text-muted me-1">Sort by:</span>
              <strong className="fw-semibold" style={{ color: "#2D2B2A" }}>
                {selectedSort}
              </strong>
            </span>
          </div>
          <i
            className="fa-solid fa-chevron-down ms-3 flex-shrink-0"
            style={{
              color: "#DE9443",
              fontSize: "12px",
              transform: isSortOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s ease",
            }}
          ></i>
        </button>

        {isSortOpen && (
          <div
            className="position-absolute end-0 bg-white py-1 shadow-lg"
            style={{
              top: "calc(100% + 4px)",
              zIndex: 1050,
              borderRadius: "12px",
              border: "1.5px solid #E8DECF",
              minWidth: "100%",
              boxShadow: "0 8px 24px rgba(222, 148, 67, 0.18)",
              overflow: "hidden",
            }}
          >
            {sortOptions.map((opt) => {
              const isSelected = opt === selectedSort;
              return (
                <div
                  key={opt}
                  className="d-flex align-items-center justify-content-between px-3 py-2 text-start"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSort(opt);
                    setOpenDropdown(null);
                  }}
                  style={{
                    fontSize: "14px",
                    fontWeight: isSelected ? 600 : 400,
                    color: isSelected ? "#DE9443" : "#2D2B2A",
                    backgroundColor: isSelected ? "#FBF4EA" : "transparent",
                    cursor: "pointer",
                    transition: "background-color 0.15s ease",
                    minHeight: "42px",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.backgroundColor = "#FBF4EA";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.backgroundColor = "transparent";
                    }
                  }}
                >
                  <span>{opt}</span>
                  {isSelected && (
                    <i
                      className="fa-solid fa-check fs-6"
                      style={{ color: "#DE9443" }}
                    ></i>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderFilterForm = () => (
    <div
      ref={filterRef}
      className="filter-sidebar-card"
      style={{
        background: "#FFFFFF",
        border: "1.5px solid #E8DECF",
        borderRadius: "20px",
        padding: "24px 20px",
        boxShadow: "0 8px 24px rgba(222, 148, 67, 0.06)",
        position: "relative",
      }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
        <h5 className="fw-bold m-0 fs-6 d-flex align-items-center gap-2">
          <i className="fa-solid fa-sliders" style={{ color: "#DE9443" }}></i>
          Filters
        </h5>
        <div className="d-flex align-items-center gap-2">
          <button
            className="btn p-0 border-0 text-muted small fw-semibold d-flex align-items-center gap-1"
            style={{ color: "#DE9443", fontSize: "13px" }}
            onClick={() => {
              setSelectedCategory("All Categories");
              setSelectedSubject("All Subjects");
              setSelectedExamType("All");
              setSelectedLanguage("All Languages");
              setSelectedDuration("Any Duration");
              setOpenDropdown(null);
            }}
          >
            <i className="fa-solid fa-arrow-rotate-left fs-7"></i>
            Clear All
          </button>
          {showMobileFilter && (
            <button
              className="btn btn-sm btn-outline-secondary d-lg-none ms-2 rounded-circle"
              onClick={() => {
                setOpenDropdown(null);
                setShowMobileFilter(false);
              }}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          )}
        </div>
      </div>

      {/* Category */}
      {renderCustomDropdown(
        "category",
        "Category",
        categoryOptions,
        selectedCategory,
        setSelectedCategory
      )}

      {/* Subject */}
      {renderCustomDropdown(
        "subject",
        "Subject",
        subjectOptions,
        selectedSubject,
        setSelectedSubject
      )}

      {/* Exam Type Pill Chips */}
      <div className="filter-group mb-3">
        <label className="fw-semibold text-muted mb-2 d-block" style={{ fontSize: "13px" }}>
          Exam Type
        </label>
        <div className="d-flex gap-2 mt-1">
          {["All", "Free", "Paid"].map((type) => (
            <button
              key={type}
              type="button"
              className="btn btn-sm flex-grow-1 fw-semibold py-2"
              onClick={() => setSelectedExamType(type)}
              style={{
                borderRadius: "30px",
                fontSize: "13px",
                backgroundColor: selectedExamType === type ? "#DE9443" : "#FFFDF9",
                color: selectedExamType === type ? "#FFFFFF" : "#555555",
                border: "1.5px solid",
                borderColor: selectedExamType === type ? "#DE9443" : "#E8DECF",
                transition: "all 0.2s ease",
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Language */}
      {renderCustomDropdown(
        "language",
        "Language",
        languageOptions,
        selectedLanguage,
        setSelectedLanguage
      )}

      {/* Duration */}
      {renderCustomDropdown(
        "duration",
        "Duration",
        durationOptions,
        selectedDuration,
        setSelectedDuration
      )}

      <button
        className="saras-btn-primary w-100 py-2.5 fs-6 fw-bold mt-2"
        style={{
          borderRadius: "30px",
          boxShadow: "0 4px 14px rgba(222, 148, 67, 0.2)",
        }}
        onClick={() => {
          setOpenDropdown(null);
          setShowMobileFilter(false);
        }}
      >
        Apply Filters
      </button>
    </div>
  );

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold m-0">Test Series Listing</h2>
          <p className="text-muted small m-0">Select a test series to begin practice</p>
        </div>

        {/* Mobile Filter Toggle Button */}
        <button
          className="saras-btn-outline d-lg-none d-flex align-items-center gap-2 py-2 px-3"
          style={{ borderRadius: "50px" }}
          onClick={() => setShowMobileFilter(true)}
        >
          <i className="fa-solid fa-sliders"></i> Filters
        </button>
      </div>

      <div className="row g-4">
        {/* Desktop Left Filter Sidebar */}
        <div className="col-lg-3 d-none d-lg-block">
          {renderFilterForm()}
        </div>

        {/* Right Test Listing Area */}
        <div className="col-lg-9 col-12">
          <div
            className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 p-2 rounded-4"
            style={{ background: "#FBF4EA", border: "1px solid #e8decf" }}
          >
            {/* Round Search Bar */}
            <div className="flex-grow-1" style={{ maxWidth: "440px" }}>
              <div
                className="d-flex align-items-center gap-2 bg-white px-3"
                style={{
                  height: "48px",
                  borderRadius: "50px",
                  border: "1.5px solid #e8decf",
                  boxShadow: "0 4px 14px rgba(222, 148, 67, 0.08)",
                }}
              >
                <i
                  className="fa-solid fa-magnifying-glass fs-6"
                  style={{ color: "#DE9443" }}
                ></i>
                <input
                  type="text"
                  className="form-control border-0 p-0 shadow-none bg-transparent"
                  placeholder="Search tests by title, subject..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ fontSize: "14px", fontWeight: 500, color: "#2d2b2a" }}
                />
                {searchQuery && (
                  <button
                    className="btn btn-sm p-0 border-0 text-muted"
                    onClick={() => setSearchQuery("")}
                    title="Clear search"
                  >
                    <i className="fa-solid fa-circle-xmark"></i>
                  </button>
                )}
              </div>
            </div>

            {/* Custom Sort Dropdown */}
            {renderCustomSortDropdown()}
          </div>

          <div className="d-flex flex-column gap-3 mb-4">
            {testListings.map((test) => (
              <div className="saras-card p-3" key={test.id}>
                <div className="row align-items-center g-3">
                  <div className="col-lg-8 col-md-7">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <span
                        className={
                          test.isFree ? "saras-badge-free" : "saras-badge-price"
                        }
                      >
                        {test.badge === "Free" ? "Free" : test.price}
                      </span>
                      <h5 className="fw-bold m-0 fs-6">{test.title}</h5>
                    </div>

                    <div className="d-flex flex-wrap gap-2 text-muted small">
                      <span>
                        <i className="fa-regular fa-file-lines me-1 text-warning"></i>
                        {test.questions}
                      </span>
                      <span>•</span>
                      <span>
                        <i className="fa-solid fa-award me-1 text-warning"></i>
                        {test.marks}
                      </span>
                      <span>•</span>
                      <span>
                        <i className="fa-regular fa-clock me-1 text-warning"></i>
                        {test.duration}
                      </span>
                      <span>•</span>
                      <span>
                        <i className="fa-solid fa-language me-1 text-warning"></i>
                        {test.language}
                      </span>
                    </div>
                  </div>

                  <div className="col-lg-4 col-md-5 d-flex align-items-center justify-content-start justify-content-md-end gap-2">
                    <button
                      className="saras-btn-primary fs-6 p-0"
                      onClick={() => handleNav(test.isFree ? "instructions" : "detail")}
                      style={{
                        width: "135px",
                        height: "42px",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {test.isFree ? "Start Test" : "View Details"}
                    </button>
                    <button
                      className={`saras-btn-outline p-0 fs-5 ${
                        wishlistedIds.includes(test.id) ? "active" : ""
                      }`}
                      onClick={() => toggleWishlist(test.id)}
                      style={{
                        width: "42px",
                        height: "42px",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: wishlistedIds.includes(test.id)
                          ? "var(--saras-orange-light)"
                          : "transparent",
                        borderColor: "var(--saras-orange)",
                        color: "var(--saras-orange)",
                        borderRadius: "8px",
                      }}
                      title="Wishlist"
                      aria-label="Wishlist"
                    >
                      <i
                        className={`${
                          wishlistedIds.includes(test.id) ? "fa-solid" : "fa-regular"
                        } fa-heart`}
                      ></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="d-flex justify-content-center align-items-center gap-2 mt-4 flex-wrap">
            <button className="btn btn-outline-secondary btn-sm px-3">
              <i className="fa-solid fa-chevron-left"></i>
            </button>
            <button
              className="btn btn-sm btn-warning text-white font-bold"
              style={{ background: "#DE9443" }}
            >
              1
            </button>
            <button className="btn btn-outline-secondary btn-sm">2</button>
            <button className="btn btn-outline-secondary btn-sm">3</button>
            <button className="btn btn-outline-secondary btn-sm">4</button>
            <button className="btn btn-outline-secondary btn-sm">5</button>
            <span className="text-muted">...</span>
            <button className="btn btn-outline-secondary btn-sm">20</button>
            <button className="btn btn-outline-secondary btn-sm px-3">
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Filter Slide-Over Modal / Drawer */}
      {showMobileFilter && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-end d-lg-none"
          style={{ background: "rgba(0,0,0,0.5)", zIndex: 1060 }}
          onClick={() => setShowMobileFilter(false)}
        >
          <div
            className="bg-white h-100 p-3 overflow-y-auto"
            style={{ width: "85%", maxWidth: "340px" }}
            onClick={(e) => e.stopPropagation()}
          >
            {renderFilterForm()}
          </div>
        </div>
      )}
    </div>
  );
}
