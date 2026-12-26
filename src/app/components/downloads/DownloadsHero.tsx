"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export default function DownloadsHero() {
  return (
    <div className="downloads-hero-section">
      {/* 1. Breadcrumb */}
      <nav className="downloads-breadcrumb" aria-label="Breadcrumb">
        <ol className="breadcrumb-list">
          <li>
            <Link href="/" className="breadcrumb-link-theme">
              Home
            </Link>
          </li>
          <li className="breadcrumb-separator">
            <ChevronRight size={14} />
          </li>
          <li className="breadcrumb-active-bold" aria-current="page">
            DIGITAL BOOK
          </li>
        </ol>
      </nav>

      {/* 2. Download Hero Container */}
      <div className="downloads-hero-card">
        {/* Subtle Decorative Ambient Elements */}
        <div className="hero-decor-circle hero-decor-1"></div>
        <div className="hero-decor-circle hero-decor-2"></div>
        <div className="hero-decor-lines"></div>

        <div className="row align-items-center g-4 position-relative" style={{ zIndex: 2, width: "100%", margin: 0 }}>
          {/* Left Column: Content & CTAs */}
          <div className="col-lg-7 col-md-12">
            <div className="downloads-hero-content-box">
              {/* Badge */}
              <div className="hero-badge-pill mb-3">
                <span className="badge-icon">
                  <i className="fa-solid fa-file-pdf"></i>
                </span>
                <span className="badge-text">Free Educational Resources</span>
              </div>

              {/* Main Heading */}
              <h1 className="downloads-hero-main-title mb-3">
                DIGITAL BOOK &amp; <span className="highlight-orange">Learn</span>
              </h1>

              {/* Supporting Text */}
              <p className="downloads-hero-lead-text mb-4">
                Explore spiritual, devotional and educational DIGITAL BOOK in PDF format.
              </p>

              {/* CTAs */}
              <div className="d-flex flex-wrap align-items-center gap-3">
                <a href="#latest-downloads" className="saras-btn-hero-primary text-decoration-none">
                  <i className="fa-solid fa-arrow-down-to-bracket me-2"></i>
                  Explore DIGITAL BOOK
                </a>
                <a href="#quick-categories" className="downloads-secondary-link-btn text-decoration-none">
                  Free Educational Resources <i className="fa-solid fa-arrow-right ms-2 fs-6"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Book & PDF Visual Composition */}
          <div className="col-lg-5 col-md-12 d-flex justify-content-center justify-content-lg-end align-items-center text-center text-lg-end mt-4 mt-lg-0">
            <div className="downloads-hero-visual-container">
              {/* Soft Ambient Glow */}
              <div className="hero-visual-glow"></div>

              {/* Main Visual Image Wrapper */}
              <div className="hero-main-visual-frame">
                <Image
                  src="/img/downloads_hero_book_visual.jpg"
                  alt="DIGITAL BOOK spiritual and educational books in PDF format"
                  width={500}
                  height={380}
                  className="hero-visual-img"
                  priority
                />

                {/* Floating PDF Accent Badge */}
                <div className="floating-pdf-card-badge">
                  <div className="pdf-badge-icon">
                    <i className="fa-solid fa-file-pdf"></i>
                  </div>
                  <div className="pdf-badge-info">
                    <span className="pdf-badge-title">PDF FORMAT</span>
                    <span className="pdf-badge-sub">Free High Quality</span>
                  </div>
                </div>

                {/* Floating Small Accent Document */}
                <div className="floating-doc-mini-tag">
                  <i className="fa-solid fa-om text-warning me-1"></i>
                  <span>Vedic Wisdom</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
