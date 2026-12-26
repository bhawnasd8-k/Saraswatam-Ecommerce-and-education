"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Breadcrumb from "@/app/components/common/Breadcrumb";
import {
  BookOpen,
  Search,
  Sparkles,
  ArrowRight,
  Tablet,
  Zap,
  GraduationCap,
  Tag,
  Star,
  Download,
  Eye,
  ShoppingCart,
  CheckCircle2,
  ChevronDown,
  Layers,
  Award,
  Globe,
  Calculator,
  Brain,
  FileCheck,
  BookMarked,
  Clock,
  Smartphone,
  Check,
  LayoutGrid,
  ClipboardCheck,
  IndianRupee,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  EBOOK_FEATURES,
  FEATURED_EBOOKS,
  FREE_EBOOKS,
  EBOOK_CATEGORIES,
  EBOOK_HOW_STEPS,
  EBOOK_TESTIMONIALS,
  EBOOK_FAQS,
  EbookItem,
  EbookFeatureItem,
  EbookCategoryItem,
  EbookStepItem,
} from "./ebooksData";
import "./ebooks.css";

export default function EbooksPageClient() {
  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedExam, setSelectedExam] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [selectedPriceRange, setSelectedPriceRange] = useState("All");

  // UI Interactive States
  const [activeFilterTab, setActiveFilterTab] = useState<string | null>("category");
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");
  const [previewNotification, setPreviewNotification] = useState<string | null>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [showAllFeatured, setShowAllFeatured] = useState(false);

  // Dynamic Filtering Logic
  const filteredEbooks = useMemo(() => {
    return FEATURED_EBOOKS.filter((book) => {
      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = book.title.toLowerCase().includes(q);
        const matchesCat = book.category.toLowerCase().includes(q);
        const matchesExam = book.exam.toLowerCase().includes(q);
        if (!matchesTitle && !matchesCat && !matchesExam) return false;
      }

      // Category Filter
      if (selectedCategory !== "All" && book.category !== selectedCategory) {
        return false;
      }

      // Exam Filter
      if (selectedExam !== "All" && book.exam !== selectedExam) {
        return false;
      }

      // Language Filter
      if (selectedLanguage !== "All" && book.language !== selectedLanguage) {
        return false;
      }

      // Price Filter
      if (selectedPriceRange === "Under100" && book.price >= 100) return false;
      if (selectedPriceRange === "100-250" && (book.price < 100 || book.price > 250)) return false;
      if (selectedPriceRange === "250+" && book.price < 250) return false;

      return true;
    });
  }, [searchQuery, selectedCategory, selectedExam, selectedLanguage, selectedPriceRange]);

  // Slider Pagination Logic
  const CARDS_PER_PAGE = 4;
  const totalFeaturedPages = Math.max(1, Math.ceil(filteredEbooks.length / CARDS_PER_PAGE));

  const visibleFeaturedEbooks = useMemo(() => {
    if (showAllFeatured) return filteredEbooks;
    const start = featuredIndex * CARDS_PER_PAGE;
    return filteredEbooks.slice(start, start + CARDS_PER_PAGE);
  }, [filteredEbooks, featuredIndex, showAllFeatured]);

  const handleNextFeatured = () => {
    setFeaturedIndex((prev) => (prev + 1) % totalFeaturedPages);
  };

  const handlePrevFeatured = () => {
    setFeaturedIndex((prev) => (prev - 1 + totalFeaturedPages) % totalFeaturedPages);
  };

  // Preview Handler
  const handleReadPreview = (title: string) => {
    setPreviewNotification(`Opening digital reader preview for "${title}"...`);
    setTimeout(() => {
      setPreviewNotification(null);
    }, 4000);
  };

  // Scroll Helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Icon Helper for Quick Features
  const renderFeatureIcon = (icon: EbookFeatureItem["iconName"]) => {
    switch (icon) {
      case "anywhere":
        return <Tablet size={26} aria-hidden="true" />;
      case "instant":
        return <Zap size={26} aria-hidden="true" />;
      case "exam":
        return <GraduationCap size={26} aria-hidden="true" />;
      case "affordable":
        return <Tag size={26} aria-hidden="true" />;
      default:
        return <BookOpen size={26} aria-hidden="true" />;
    }
  };

  // Icon Helper for Category Cards
  const renderCategoryIcon = (icon: EbookCategoryItem["iconName"]) => {
    switch (icon) {
      case "exam":
        return <Award size={26} aria-hidden="true" />;
      case "school":
        return <BookMarked size={26} aria-hidden="true" />;
      case "college":
        return <GraduationCap size={26} aria-hidden="true" />;
      case "math":
        return <Calculator size={26} aria-hidden="true" />;
      case "science":
        return <Zap size={26} aria-hidden="true" />;
      case "english":
        return <BookOpen size={26} aria-hidden="true" />;
      case "gk":
        return <Globe size={26} aria-hidden="true" />;
      case "current":
        return <Clock size={26} aria-hidden="true" />;
      default:
        return <BookOpen size={26} aria-hidden="true" />;
    }
  };

  // Icon Helper for Book Covers
  const getCoverClass = (color: string) => {
    switch (color) {
      case "navy": return "cover-navy";
      case "teal": return "cover-teal";
      case "blue": return "cover-blue";
      case "purple": return "cover-purple";
      case "maroon": return "cover-maroon";
      case "indigo": return "cover-indigo";
      default: return "cover-navy";
    }
  };

  const renderCoverIcon = (icon: EbookItem["coverIcon"]) => {
    switch (icon) {
      case "exam": return <Award size={32} aria-hidden="true" />;
      case "gk": return <Globe size={32} aria-hidden="true" />;
      case "math": return <Calculator size={32} aria-hidden="true" />;
      case "reasoning": return <Brain size={32} aria-hidden="true" />;
      case "english": return <BookOpen size={32} aria-hidden="true" />;
      case "pyq": return <FileCheck size={32} aria-hidden="true" />;
      default: return <BookOpen size={32} aria-hidden="true" />;
    }
  };

  // Icon Helper for How Steps
  const renderHowIcon = (icon: EbookStepItem["iconName"]) => {
    switch (icon) {
      case "choose": return <BookOpen size={24} aria-hidden="true" />;
      case "purchase": return <ShoppingCart size={24} aria-hidden="true" />;
      case "access": return <Zap size={24} aria-hidden="true" />;
      case "learn": return <GraduationCap size={24} aria-hidden="true" />;
      default: return <BookOpen size={24} aria-hidden="true" />;
    }
  };

  return (
    <div className="ebooks-page-wrapper">
      <div className="ebooks-container">
        <Breadcrumb title="Digital Books" items={[{ label: "Digital Book" }]} noContainer />

        {/* Interactive Toast Notification */}
        {previewNotification && (
          <div
            style={{
              position: "fixed",
              bottom: "30px",
              right: "30px",
              backgroundColor: "var(--theme, #de9443)",
              color: "#ffffff",
              padding: "16px 28px",
              borderRadius: "50px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
              zIndex: 9999,
              fontWeight: 700,
              fontSize: "14.5px",
            }}
            role="alert"
          >
            📙 {previewNotification}
          </div>
        )}

        {/* ==========================================
            1. HERO SECTION
           ========================================== */}
        <section className="ebooks-hero" aria-label="E-Books Hero Banner">
          <div className="ebooks-hero-content">
            <div className="ebooks-hero-badge">
              <Sparkles size={14} aria-hidden="true" />
              <span>Digital Learning Library</span>
            </div>

            <h1 className="ebooks-hero-title">
              Explore E-Books &amp;{" "}
              <span className="highlight-orange">Learn Anywhere</span>
            </h1>

            <p className="ebooks-hero-desc">
              Access quality digital books, study materials and exam preparation
              resources anytime, anywhere.
            </p>

            <div className="ebooks-hero-btns">
              <a
                href="#featured-ebooks"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("featured-ebooks");
                }}
                className="btn-primary-hero"
                aria-label="Explore E-Books"
              >
                <span>Explore E-Books</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>

              <a
                href="#ebook-categories"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("ebook-categories");
                }}
                className="btn-secondary-hero"
                aria-label="Browse Categories"
              >
                <Layers size={18} aria-hidden="true" />
                <span>Browse Categories</span>
              </a>
            </div>
          </div>

          <div className="ebooks-hero-visual">
            <img
              src="/img/ebooks-hero-visual.jpg"
              alt="Female student studying with headphones on a tablet displaying an open digital e-book"
              className="ebooks-hero-img"
              width={620}
              height={415}
            />
          </div>
        </section>

        {/* ==========================================
            2. QUICK FEATURES
           ========================================== */}
        <section className="ebooks-features-section" aria-label="Quick Features">
          <div className="ebooks-features-grid" role="list">
            {EBOOK_FEATURES.map((feat) => (
              <div key={feat.id} className="ebook-feature-card" role="listitem">
                <div className="feature-icon-box">{renderFeatureIcon(feat.iconName)}</div>
                <h3 className="feature-title">{feat.title}</h3>
                <p className="feature-desc">{feat.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ==========================================
            3. E-BOOK SEARCH & FILTER SECTION
           ========================================== */}
        {/* ==========================================
            3. E-BOOK SEARCH & FILTER SECTION
           ========================================== */}
        <section className="ebooks-filter-section" aria-label="Search and Filter E-Books">
          <div className="filter-card-container">
            {/* Main Title & Gradient Accent Divider */}
            <h2 className="filter-heading-center">Find Your E-Book</h2>
            <div className="filter-accent-divider" aria-hidden="true" />

            {/* Search Input Banner */}
            <div className="search-input-banner">
              <Search size={20} className="search-banner-icon" aria-hidden="true" />
              <input
                type="text"
                placeholder="Search by book name, subject or exam"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search e-books"
              />
              <button
                type="button"
                className="btn-search-ebooks"
                onClick={() => scrollToSection("featured-ebooks")}
              >
                Search E-Books
              </button>
            </div>

            {/* 5 Filter Pill Cards Row */}
            <div className="filter-buttons-row">
              <button
                type="button"
                className={`filter-pill-card ${activeFilterTab === "category" ? "active" : ""} ${selectedCategory !== "All" ? "has-selected" : ""}`}
                onClick={() => setActiveFilterTab(activeFilterTab === "category" ? null : "category")}
              >
                <LayoutGrid size={22} className="filter-card-icon" />
                <span className="filter-card-label">Category</span>
                {selectedCategory !== "All" && <span className="selected-dot">•</span>}
              </button>

              <button
                type="button"
                className={`filter-pill-card ${activeFilterTab === "exam" ? "active" : ""} ${selectedExam !== "All" ? "has-selected" : ""}`}
                onClick={() => setActiveFilterTab(activeFilterTab === "exam" ? null : "exam")}
              >
                <ClipboardCheck size={22} className="filter-card-icon" />
                <span className="filter-card-label">Exam</span>
                {selectedExam !== "All" && <span className="selected-dot">•</span>}
              </button>

              <button
                type="button"
                className={`filter-pill-card ${activeFilterTab === "language" ? "active" : ""} ${selectedLanguage !== "All" ? "has-selected" : ""}`}
                onClick={() => setActiveFilterTab(activeFilterTab === "language" ? null : "language")}
              >
                <Globe size={22} className="filter-card-icon" />
                <span className="filter-card-label">Language</span>
                {selectedLanguage !== "All" && <span className="selected-dot">•</span>}
              </button>

              <button
                type="button"
                className={`filter-pill-card ${activeFilterTab === "price" ? "active" : ""} ${selectedPriceRange !== "All" ? "has-selected" : ""}`}
                onClick={() => setActiveFilterTab(activeFilterTab === "price" ? null : "price")}
              >
                <IndianRupee size={20} className="filter-card-icon" />
                <span className="filter-card-label">Price</span>
                {selectedPriceRange !== "All" && <span className="selected-dot">•</span>}
              </button>

              <button
                type="button"
                className={`filter-pill-card ${activeFilterTab === "more" ? "active" : ""}`}
                onClick={() => setActiveFilterTab(activeFilterTab === "more" ? null : "more")}
              >
                <SlidersHorizontal size={20} className="filter-card-icon" />
                <span className="filter-card-label">More Filters</span>
              </button>
            </div>

            {/* Expandable Options Drawer */}
            {activeFilterTab && (
              <div className="filter-options-drawer">
                {activeFilterTab === "category" && (
                  <div className="drawer-options-group">
                    <span className="drawer-group-title">Select Category:</span>
                    <div className="drawer-pills-wrap">
                      {["All", "Competitive Exams", "School", "College", "General Knowledge", "Mathematics", "Science", "English"].map(
                        (cat) => (
                          <button
                            key={cat}
                            type="button"
                            className={`pill-option-btn ${selectedCategory === cat ? "selected" : ""}`}
                            onClick={() => setSelectedCategory(cat)}
                          >
                            {cat}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}

                {activeFilterTab === "exam" && (
                  <div className="drawer-options-group">
                    <span className="drawer-group-title">Select Target Exam:</span>
                    <div className="drawer-pills-wrap">
                      {["All", "SSC", "UPSC", "Banking", "Railway", "Defence", "Teaching", "Other Exams"].map((ex) => (
                        <button
                          key={ex}
                          type="button"
                          className={`pill-option-btn ${selectedExam === ex ? "selected" : ""}`}
                          onClick={() => setSelectedExam(ex)}
                        >
                          {ex}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeFilterTab === "language" && (
                  <div className="drawer-options-group">
                    <span className="drawer-group-title">Select Medium / Language:</span>
                    <div className="drawer-pills-wrap">
                      {["All", "English", "Hindi", "Bilingual"].map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          className={`pill-option-btn ${selectedLanguage === lang ? "selected" : ""}`}
                          onClick={() => setSelectedLanguage(lang)}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeFilterTab === "price" && (
                  <div className="drawer-options-group">
                    <span className="drawer-group-title">Select Price Range:</span>
                    <div className="drawer-pills-wrap">
                      {[
                        { label: "All Prices", val: "All" },
                        { label: "Free Books", val: "Free" },
                        { label: "Under ₹100", val: "Under100" },
                        { label: "₹100–₹250", val: "100-250" },
                        { label: "₹250+", val: "250+" },
                      ].map((pr) => (
                        <button
                          key={pr.val}
                          type="button"
                          className={`pill-option-btn ${selectedPriceRange === pr.val ? "selected" : ""}`}
                          onClick={() => setSelectedPriceRange(pr.val)}
                        >
                          {pr.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeFilterTab === "more" && (
                  <div className="drawer-options-group">
                    <span className="drawer-group-title">All Active Filters &amp; Reset:</span>
                    <div className="drawer-active-summary">
                      <span>Category: <strong>{selectedCategory}</strong></span>
                      <span>Exam: <strong>{selectedExam}</strong></span>
                      <span>Language: <strong>{selectedLanguage}</strong></span>
                      <span>Price: <strong>{selectedPriceRange}</strong></span>
                      <button
                        type="button"
                        className="btn-reset-all-drawer"
                        onClick={() => {
                          setSelectedCategory("All");
                          setSelectedExam("All");
                          setSelectedLanguage("All");
                          setSelectedPriceRange("All");
                          setSearchQuery("");
                        }}
                      >
                        Reset All Filters ↺
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ==========================================
            4. FEATURED E-BOOKS
           ========================================== */}
        {/* ==========================================
            4. FEATURED E-BOOKS (4 CARDS SLIDER MODE)
           ========================================== */}
        <section
          id="featured-ebooks"
          className="featured-ebooks-section"
          aria-labelledby="featured-ebooks-heading"
        >
          <div className="section-header-row">
            <div className="section-header-title-left">
              <h2 id="featured-ebooks-heading" className="section-title-left">
                Featured E-Books
              </h2>
              <span className="count-badge-pill">{filteredEbooks.length} available</span>
            </div>

            <div className="section-header-controls-right">
              <button
                type="button"
                className="btn-view-all-side"
                onClick={() => setShowAllFeatured(!showAllFeatured)}
              >
                <span>{showAllFeatured ? "Show Slider" : "View All"}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>

              {!showAllFeatured && totalFeaturedPages > 1 && (
                <div className="slider-arrow-btns">
                  <button
                    type="button"
                    className="slider-arrow-btn"
                    onClick={handlePrevFeatured}
                    aria-label="Previous featured e-books"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span className="slider-page-indicator">
                    {featuredIndex + 1}/{totalFeaturedPages}
                  </span>
                  <button
                    type="button"
                    className="slider-arrow-btn"
                    onClick={handleNextFeatured}
                    aria-label="Next featured e-books"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="ebooks-grid grid-4-cols" role="list">
            {visibleFeaturedEbooks.length > 0 ? (
              visibleFeaturedEbooks.map((book) => (
                <article key={book.id} className="ebook-card" role="listitem">
                  <span className="ebook-discount-badge">{book.discount}</span>

                  <div className={`ebook-cover-container ${getCoverClass(book.coverColor)}`} aria-hidden="true">
                    <div className="cover-icon-wrap">{renderCoverIcon(book.coverIcon)}</div>
                    <p className="ebook-cover-title">{book.title}</p>
                  </div>

                  <span className="ebook-cat-badge">{book.category}</span>
                  <h3 className="ebook-title">{book.title}</h3>
                  <p className="ebook-desc">{book.description}</p>

                  <div className="ebook-rating-row">
                    <Star size={14} className="rating-star" aria-hidden="true" />
                    <span className="rating-score">{book.rating}</span>
                    <span className="reviews-count">({book.reviewsCount} Reviews)</span>
                  </div>

                  <div className="ebook-price-row">
                    <span className="original-price">₹{book.originalPrice}</span>
                    <span className="sale-price">₹{book.price}</span>
                  </div>

                  <div className="ebook-actions">
                    <button
                      type="button"
                      className="btn-read-preview"
                      onClick={() => handleReadPreview(book.title)}
                      aria-label={`Read preview of ${book.title}`}
                    >
                      <Eye size={15} aria-hidden="true" />
                      <span>Read Preview</span>
                    </button>

                    <Link
                      href={book.buyUrl}
                      className="btn-buy-ebook"
                      aria-label={`Buy ${book.title} for ₹${book.price}`}
                    >
                      <ShoppingCart size={15} aria-hidden="true" />
                      <span>Buy E-Book</span>
                    </Link>
                  </div>
                </article>
              ))
            ) : (
              <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "48px 20px" }}>
                <h3>No E-Books found matching your filters</h3>
                <p>Try resetting your category, exam or price selection.</p>
              </div>
            )}
          </div>
        </section>

        {/* ==========================================
            5. FREE E-BOOK SECTION
           ========================================== */}
        <section className="free-ebooks-section" aria-labelledby="free-ebooks-heading">
          <div className="section-header-center">
            <h2 id="free-ebooks-heading" className="section-title">
              Free E-Books
            </h2>
            <div className="section-divider" aria-hidden="true" />
          </div>

          <p className="free-ebooks-desc">
            Start learning today with our collection of free digital resources.
          </p>

          <div className="ebooks-grid" role="list">
            {FREE_EBOOKS.map((book) => (
              <article key={book.id} className="ebook-card" role="listitem">
                <span className="free-badge-tag">FREE</span>

                <div className={`ebook-cover-container ${getCoverClass(book.coverColor)}`} aria-hidden="true">
                  <div className="cover-icon-wrap">{renderCoverIcon(book.coverIcon)}</div>
                  <p className="ebook-cover-title">{book.title}</p>
                </div>

                <span className="ebook-cat-badge">{book.category}</span>
                <h3 className="ebook-title">{book.title}</h3>
                <p className="ebook-desc">{book.description}</p>

                <div className="ebook-price-row">
                  <span className="free-price-tag">FREE</span>
                  <span style={{ fontSize: "12.5px", color: "#94A3B8" }}>
                    • {book.fileSize} ({book.pages} Pages)
                  </span>
                </div>

                <div className="ebook-actions">
                  <button
                    type="button"
                    className="btn-read-preview"
                    onClick={() => handleReadPreview(book.title)}
                    aria-label={`Read ${book.title} online now`}
                  >
                    <BookOpen size={15} aria-hidden="true" />
                    <span>Read Now</span>
                  </button>

                  <a
                    href={book.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-download-free"
                    aria-label={`DIGITAL BOOK ${book.title}`}
                  >
                    <Download size={15} aria-hidden="true" />
                    <span>DIGITAL BOOK</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ==========================================
            6. E-BOOK CATEGORIES
           ========================================== */}
        <section
          id="ebook-categories"
          className="ebooks-categories-section"
          aria-labelledby="categories-heading"
        >
          <div className="section-header-center">
            <h2 id="categories-heading" className="section-title">
              Browse E-Books by Category
            </h2>
            <div className="section-divider" aria-hidden="true" />
          </div>

          <div className="categories-grid" role="list">
            {EBOOK_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="category-card"
                role="listitem"
                onClick={() => {
                  setSelectedCategory(cat.name);
                  scrollToSection("featured-ebooks");
                }}
              >
                <div className="category-icon-box">{renderCategoryIcon(cat.iconName)}</div>
                <h3 className="category-name">{cat.name}</h3>
                <span className="category-count">{cat.count}</span>
                <span className="category-explore-link">
                  <span>Explore</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ==========================================
            7. WHY CHOOSE OUR E-BOOKS
           ========================================== */}
        <section className="why-choose-section" aria-label="Why Choose Our E-Books">
          <div className="why-left-visual">
            <img
              src="/img/ebooks-hero-visual.jpg"
              alt="Student using tablet and laptop for digital e-book reading"
              className="why-img"
            />
          </div>

          <div className="why-right-content">
            <h2 className="why-title">Everything You Need to Learn Better</h2>

            <div className="benefits-list">
              <div className="benefit-item">
                <div className="benefit-icon-box">
                  <CheckCircle2 size={22} aria-hidden="true" />
                </div>
                <div className="benefit-info">
                  <h3 className="benefit-title">Easy Digital Access</h3>
                  <p className="benefit-desc">Access your books anytime from your personal library.</p>
                </div>
              </div>

              <div className="benefit-item">
                <div className="benefit-icon-box">
                  <Smartphone size={22} aria-hidden="true" />
                </div>
                <div className="benefit-info">
                  <h3 className="benefit-title">Study on Any Device</h3>
                  <p className="benefit-desc">Read seamlessly on mobile, tablet, laptop or desktop.</p>
                </div>
              </div>

              <div className="benefit-item">
                <div className="benefit-icon-box">
                  <Sparkles size={22} aria-hidden="true" />
                </div>
                <div className="benefit-info">
                  <h3 className="benefit-title">Updated Content</h3>
                  <p className="benefit-desc">Get useful and relevant learning resources updated for latest exams.</p>
                </div>
              </div>

              <div className="benefit-item">
                <div className="benefit-icon-box">
                  <Clock size={22} aria-hidden="true" />
                </div>
                <div className="benefit-info">
                  <h3 className="benefit-title">Learn at Your Own Pace</h3>
                  <p className="benefit-desc">Study whenever it works for you without any restrictions.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            8. HOW IT WORKS
           ========================================== */}
        <section className="ebooks-how-section" aria-labelledby="how-it-works-heading">
          <div className="section-header-center">
            <h2 id="how-it-works-heading" className="section-title">
              How It Works
            </h2>
            <div className="section-divider" aria-hidden="true" />
          </div>

          <div className="ebooks-how-grid" role="list">
            {EBOOK_HOW_STEPS.map((step) => (
              <div key={step.id} className="how-step-card" role="listitem">
                <span className="step-num-badge">{step.stepNumber}</span>
                <div className="step-icon-box">{renderHowIcon(step.iconName)}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </section>


        {/* ==========================================
            10. TESTIMONIALS SECTION
           ========================================== */}
        <section className="testimonials-section" aria-labelledby="testimonials-heading">
          <div className="section-header-center">
            <h2 id="testimonials-heading" className="section-title">
              What Learners Say
            </h2>
            <div className="section-divider" aria-hidden="true" />
          </div>

          <div className="testimonials-grid" role="list">
            {EBOOK_TESTIMONIALS.map((test) => (
              <article key={test.id} className="testimonial-card" role="listitem">
                <div className="testimonial-stars">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>

                <p className="testimonial-comment">&quot;{test.comment}&quot;</p>

                <div className="student-info-row">
                  <img src={test.avatarUrl} alt={test.name} className="student-avatar" />
                  <div className="student-meta">
                    <h4 className="student-name">{test.name}</h4>
                    <span className="student-location">{test.roleLocation}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ==========================================
            11. FAQ ACCORDION SECTION
           ========================================== */}
        <section className="faq-section" aria-labelledby="faq-heading">
          <div className="section-header-center">
            <h2 id="faq-heading" className="section-title">
              Frequently Asked Questions
            </h2>
            <div className="section-divider" aria-hidden="true" />
          </div>

          <div className="faq-accordion-list">
            {EBOOK_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className={`faq-card ${isOpen ? "open" : ""}`}>
                  <button
                    type="button"
                    className="faq-question-btn"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={20}
                      className={`faq-icon-chevron ${isOpen ? "rotated" : ""}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="faq-answer-panel">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ==========================================
            12. FINAL CTA SECTION
           ========================================== */}
        <section className="ebooks-cta-section" aria-label="E-Book Call to Action">
          <div className="cta-content-left">
            <div className="cta-icon-box">
              <BookOpen size={32} aria-hidden="true" />
            </div>

            <div className="cta-text">
              <h2 className="cta-title-main">Start Your Digital Learning Journey</h2>
              <p className="cta-desc-main">
                Explore e-books, build your digital library and learn anytime, anywhere.
              </p>
            </div>
          </div>

          <div className="cta-btns-right">
            <a
              href="#featured-ebooks"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("featured-ebooks");
              }}
              className="btn-cta-explore"
            >
              <span>Explore E-Books</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>

            <a
              href="#free-ebooks"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("free-ebooks");
              }}
              className="btn-cta-free"
            >
              <span>Free E-Books</span>
            </a>
          </div>

          <div className="cta-bg-icon" aria-hidden="true">
            <BookOpen size={200} />
          </div>
        </section>

      </div>
    </div>
  );
}
