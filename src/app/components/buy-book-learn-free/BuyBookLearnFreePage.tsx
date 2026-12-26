"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Breadcrumb from "@/app/components/common/Breadcrumb";
import {
  BookOpen,
  PlayCircle,
  Tv,
  GraduationCap,
  TrendingUp,
  Award,
  ShoppingCart,
  ShoppingBag,
  FileText,
  Trophy,
  Key,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Globe,
  Calculator,
  Brain,
  FileCheck,
  Heart,
  Share2,
} from "lucide-react";
import {
  LEARN_FREE_FEATURES,
  LEARN_FREE_BOOKS,
  HOW_IT_WORKS_STEPS,
  BookItem,
  FeatureItem,
  StepItem,
} from "./learnFreeData";
import "./buy-book-learn-free.css";

export default function BuyBookLearnFreePage() {
  const [wishlistedIds, setWishlistedIds] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize wishlist from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("saraswatam_learn_free_wishlist");
      if (saved) {
        setWishlistedIds(JSON.parse(saved));
      }
    } catch (e) {
      // Ignore localStorage error
    }
  }, []);

  // Wishlist toggle handler
  const handleToggleWishlist = (bookId: string, bookTitle: string) => {
    setWishlistedIds((prev) => {
      const exists = prev.includes(bookId);
      const updated = exists ? prev.filter((id) => id !== bookId) : [...prev, bookId];
      try {
        localStorage.setItem("saraswatam_learn_free_wishlist", JSON.stringify(updated));
      } catch (e) {
        // Ignore localStorage error
      }
      setToastMessage(exists ? `Removed "${bookTitle}" from Wishlist` : `Added "${bookTitle}" to Wishlist!`);
      setTimeout(() => setToastMessage(null), 3000);
      return updated;
    });
  };

  // Share book handler
  const handleShareBook = async (bookTitle: string, buyUrl: string) => {
    const shareUrl = typeof window !== "undefined" ? `${window.location.origin}${buyUrl || window.location.pathname}` : "";
    if (typeof window !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: bookTitle,
          text: `Check out ${bookTitle} on Saraswatam!`,
          url: shareUrl,
        });
        return;
      } catch (err) {
        // User cancelled or fallback
      }
    }

    if (typeof window !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareUrl || window.location.href);
        setToastMessage(`Link for "${bookTitle}" copied to clipboard!`);
        setTimeout(() => setToastMessage(null), 3000);
      } catch (err) {
        setToastMessage(`Share URL: ${shareUrl}`);
        setTimeout(() => setToastMessage(null), 3000);
      }
    }
  };

  // Helper for Feature Icons
  const renderFeatureIcon = (iconName: FeatureItem["iconName"]) => {
    switch (iconName) {
      case "book":
        return <BookOpen size={26} aria-hidden="true" />;
      case "play":
        return <Tv size={26} aria-hidden="true" />;
      case "teacher":
        return <GraduationCap size={26} aria-hidden="true" />;
      case "chart":
        return <TrendingUp size={26} aria-hidden="true" />;
      default:
        return <BookOpen size={26} aria-hidden="true" />;
    }
  };

  // Helper for Book Cover Icons & Styles
  const getBookCoverClass = (coverColor: string) => {
    switch (coverColor) {
      case "navy":
        return "cover-navy";
      case "teal":
        return "cover-teal";
      case "blue":
        return "cover-blue";
      case "purple":
        return "cover-purple";
      case "maroon":
        return "cover-maroon";
      case "indigo":
        return "cover-indigo";
      default:
        return "cover-navy";
    }
  };

  const renderBookCoverIcon = (icon: BookItem["coverIcon"]) => {
    switch (icon) {
      case "exam":
        return <Award size={32} aria-hidden="true" />;
      case "gk":
        return <Globe size={32} aria-hidden="true" />;
      case "math":
        return <Calculator size={32} aria-hidden="true" />;
      case "reasoning":
        return <Brain size={32} aria-hidden="true" />;
      case "english":
        return <BookOpen size={32} aria-hidden="true" />;
      case "pyq":
        return <FileCheck size={32} aria-hidden="true" />;
      default:
        return <BookOpen size={32} aria-hidden="true" />;
    }
  };

  // Helper for How It Works Icons
  const renderHowIcon = (iconName: StepItem["iconName"]) => {
    switch (iconName) {
      case "choose":
        return <BookOpen size={24} aria-hidden="true" />;
      case "order":
        return <ShoppingCart size={24} aria-hidden="true" />;
      case "access":
        return <Key size={24} aria-hidden="true" />;
      case "learn":
        return <GraduationCap size={24} aria-hidden="true" />;
      default:
        return <BookOpen size={24} aria-hidden="true" />;
    }
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="buy-book-learn-free-wrapper">
      <div className="learn-free-container">
        <Breadcrumb
          title="Buy Book & Learn Free"
          items={[{ label: "Buy Book & Learn Free" }]}
          noContainer
        />
        {/* ==========================================
            1. HERO SECTION
           ========================================== */}
        <section className="learn-free-hero" aria-label="Hero Banner">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} className="hero-badge-icon" aria-hidden="true" />
              <span>Learn More. Pay Less.</span>
            </div>

            <h1 className="hero-title">
              Buy Book &amp;{" "}
              <span className="highlight-orange">Learn Free</span>
            </h1>

            <p className="hero-desc">
              Buy your favourite books and unlock valuable learning resources to
              help you prepare better.
            </p>

            <div className="hero-btns">
              <a
                href="#choose-book"
                onClick={(e) => scrollToSection(e, "choose-book")}
                className="btn-primary-hero"
                aria-label="Explore Books"
              >
                <span>Explore Books</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>

              <a
                href="#how-it-works"
                onClick={(e) => scrollToSection(e, "how-it-works")}
                className="btn-secondary-hero"
                aria-label="Start Learning"
              >
                <PlayCircle size={18} aria-hidden="true" />
                <span>Start Learning</span>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="/img/buy-book-learn-free-hero.jpg"
              alt="Educational textbooks stack with graduation cap, laptop showing live video class, notes notebook, and study stationery"
              className="hero-img"
              width={520}
              height={390}
            />
          </div>
        </section>

        {/* ==========================================
            2. FEATURES SECTION
           ========================================== */}
        <section className="features-section" aria-label="Key Features">
          <div className="features-grid" role="list">
            {LEARN_FREE_FEATURES.map((feat) => (
              <div key={feat.id} className="feature-card" role="listitem">
                <div className="feature-icon-box">
                  {renderFeatureIcon(feat.iconName)}
                </div>

                <h3 className="feature-title">{feat.title}</h3>
                <p className="feature-desc">{feat.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ==========================================
            3. CHOOSE YOUR BOOK SECTION
           ========================================== */}
        <section
          id="choose-book"
          className="choose-book-section"
          aria-labelledby="choose-book-heading"
        >
          <div className="section-header-center">
            <h2 id="choose-book-heading" className="section-title">
              Choose Your Book
            </h2>
            <div className="section-divider" aria-hidden="true" />
          </div>

          <div className="books-grid" role="list">
            {LEARN_FREE_BOOKS.map((book) => {
              const isWishlisted = wishlistedIds.includes(book.id);

              return (
                <article key={book.id} className="book-card" role="listitem">
                  <span className="book-discount-badge">{book.discount}</span>

                  {/* Styled CSS Cover Representation */}
                  <div
                    className={`book-cover-container ${getBookCoverClass(
                      book.coverColor
                    )}`}
                    aria-hidden="true"
                  >
                    <div className="cover-icon-wrap">
                      {renderBookCoverIcon(book.coverIcon)}
                    </div>
                    <p className="book-cover-title">{book.title}</p>
                  </div>

                  {/* Title Row: Book Title on left, Wishlist + Share buttons on right */}
                  <div className="book-title-row">
                    <h3 className="book-title">{book.title}</h3>
                    <div className="book-card-actions-top">
                      <button
                        type="button"
                        className={`card-icon-action-btn ${isWishlisted ? "active" : ""}`}
                        onClick={() => handleToggleWishlist(book.id, book.title)}
                        aria-label={
                          isWishlisted
                            ? `Remove ${book.title} from wishlist`
                            : `Add ${book.title} to wishlist`
                        }
                        title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                      >
                        <Heart
                          size={16}
                          className={`wishlist-icon ${isWishlisted ? "filled" : ""}`}
                          aria-hidden="true"
                        />
                      </button>

                      <button
                        type="button"
                        className="card-icon-action-btn"
                        onClick={() => handleShareBook(book.title, book.buyUrl)}
                        aria-label={`Share ${book.title}`}
                        title="Share Book"
                      >
                        <Share2 size={16} className="share-icon" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <p className="book-desc">{book.description}</p>

                  <div className="book-price-row">
                    <span className="original-price">₹{book.originalPrice}</span>
                    <span className="sale-price">₹{book.price}</span>
                  </div>

                  <div className="book-actions">
                    <Link
                      href={book.buyUrl}
                      className="btn-buy-now"
                      aria-label={`Buy ${book.title} for ₹${book.price}`}
                    >
                      <ShoppingCart size={15} aria-hidden="true" />
                      <span>Buy Now</span>
                    </Link>

                    <Link
                      href={book.learnUrl || "/learning/master-book/"}
                      className="btn-learn-free"
                      aria-label={`Learn free resources for ${book.title}`}
                    >
                      <PlayCircle size={15} aria-hidden="true" />
                      <span>Learn Free</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ==========================================
            4. BUY A BOOK → UNLOCK LEARNING SECTION
           ========================================== */}
        <section
          className="unlock-learning-section"
          aria-labelledby="unlock-learning-heading"
        >
          <div className="unlock-left">
            <h2 id="unlock-learning-heading" className="unlock-title">
              Buy a Book.
              <br />
              Unlock Learning.
            </h2>
            <p className="unlock-desc">
              Your book purchase gives you more than just a book — it gives you
              access to free learning resources.
            </p>
          </div>

          <div className="unlock-right">
            <div className="unlock-flow">
              <div className="flow-step">
                <div className="flow-icon-circle">
                  <ShoppingBag size={24} aria-hidden="true" />
                </div>
                <span className="flow-label">Book Purchase</span>
              </div>

              <div className="flow-arrow" aria-hidden="true">
                <ChevronRight size={22} />
              </div>

              <div className="flow-step">
                <div className="flow-icon-circle">
                  <Tv size={24} aria-hidden="true" />
                </div>
                <span className="flow-label">Free Learning Access</span>
              </div>

              <div className="flow-arrow" aria-hidden="true">
                <ChevronRight size={22} />
              </div>

              <div className="flow-step">
                <div className="flow-icon-circle">
                  <FileText size={24} aria-hidden="true" />
                </div>
                <span className="flow-label">
                  Video Classes + Notes + Practice
                </span>
              </div>

              <div className="flow-arrow" aria-hidden="true">
                <ChevronRight size={22} />
              </div>

              <div className="flow-step">
                <div className="flow-icon-circle">
                  <Trophy size={24} aria-hidden="true" />
                </div>
                <span className="flow-label">Better Exam Preparation</span>
              </div>
            </div>
          </div>
        </section>

        {/* ==========================================
            5. HOW IT WORKS
           ========================================== */}
        <section
          id="how-it-works"
          className="how-it-works-section"
          aria-labelledby="how-it-works-heading"
        >
          <div className="section-header-center">
            <h2 id="how-it-works-heading" className="section-title">
              How It Works
            </h2>
            <div className="section-divider" aria-hidden="true" />
          </div>

          <div className="how-grid" role="list">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.id} className="how-step-card" role="listitem">
                <span className="how-step-number">{step.stepNumber}</span>

                <div className="how-icon-box">
                  {renderHowIcon(step.iconName)}
                </div>

                <h3 className="how-step-title">{step.title}</h3>
                <p className="how-step-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ==========================================
            6. FINAL CTA
           ========================================== */}
        <section className="final-cta-section" aria-label="Call to Action">
          <div className="cta-left">
            <div className="cta-icon-box">
              <BookOpen size={30} aria-hidden="true" />
            </div>

            <div className="cta-text">
              <h2 className="cta-title">
                Your Book Is Just{" "}
                <span className="highlight-cta">the Beginning.</span>
              </h2>
              <p className="cta-desc">
                Get the books you need and continue your preparation with free
                learning resources.
              </p>
            </div>
          </div>

          <a
            href="#choose-book"
            onClick={(e) => scrollToSection(e, "choose-book")}
            className="cta-btn"
            aria-label="Browse Books"
          >
            <span>Browse Books</span>
            <ArrowRight size={18} aria-hidden="true" />
          </a>

          <div className="cta-decoration" aria-hidden="true">
            <BookOpen size={180} />
          </div>
        </section>
      </div>

      {/* Floating Action Toast Notification */}
      {toastMessage && (
        <div className="learn-free-toast" role="status" aria-live="polite">
          <Sparkles size={16} className="toast-sparkle-icon" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
