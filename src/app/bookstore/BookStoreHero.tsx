"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, ChevronRight, ArrowRight } from "lucide-react";

export default function BookStoreHero() {
  return (
    <section className="bookstore-hero-section">
      <div className="container">
        {/* 1. Breadcrumb matching reference image */}
        <nav className="bookstore-breadcrumb-nav" aria-label="Breadcrumb">
          <ol className="bookstore-breadcrumb-list">
            <li>
              <Link href="/" className="bookstore-breadcrumb-link">
                Home
              </Link>
            </li>
            <li className="bookstore-breadcrumb-sep" aria-hidden="true">
              <ChevronRight size={13} />
            </li>
            <li className="bookstore-breadcrumb-active" aria-current="page">
              Book Store
            </li>
          </ol>
        </nav>

        {/* 2. Hero Card Container with Rounded Corners & Warm Palette */}
        <div className="bookstore-hero-card">
          <div className="bookstore-hero-grid">
            {/* Left Column: Content & Buttons */}
            <div className="bookstore-hero-content">
              {/* Small Label Pill */}
              <div className="bookstore-pill-badge">
                <BookOpen size={15} className="bookstore-pill-icon" />
                <span>Explore Knowledge</span>
              </div>

              {/* Main Heading */}
              <h1 className="bookstore-hero-heading">
                <span className="bookstore-heading-dark">Book</span>{" "}
                <span className="bookstore-heading-orange">Store</span>
              </h1>

              {/* Description */}
              <p className="bookstore-hero-description">
                Discover a wide collection of books for every exam and subject.
                <br className="d-none d-sm-inline" /> Learn, Prepare and Grow with
                Saraswatam.
              </p>

              {/* Action Buttons */}
              <div className="bookstore-hero-actions">
                <a
                  href="#bookcategories"
                  onClick={(e) => {
                    const target =
                      document.getElementById("bookcategories") ||
                      document.querySelector(".featured-categories") ||
                      document.querySelector(".book-categories");
                    if (target) {
                      e.preventDefault();
                      target.scrollIntoView({ behavior: "smooth", block: "start" });
                      if (typeof window !== "undefined") {
                        window.history.pushState(null, "", "#bookcategories");
                      }
                    }
                  }}
                  className="bookstore-btn-browse"
                >
                  <BookOpen size={16} className="bookstore-btn-book-icon" />
                  <span>Browse Books</span>
                  <ChevronRight size={15} className="bookstore-btn-chevron" />
                </a>

                {/* <Link href="/mcqbooks" className="bookstore-btn-mcq">
                  <span>Explore MCQ Books</span>
                  <ArrowRight size={16} className="bookstore-btn-arrow" />
                </Link> */}
              </div>
            </div>

            {/* Right Column: Premium Glowing Book Visual */}
            <div className="bookstore-hero-visual-wrapper">
              <div className="bookstore-hero-img-box">
                <Image
                  src="/img/bookstore/bookstore-hero-visual.png"
                  alt="Saraswatam Book Store Collection - Competitive Exams, Academic, General Knowledge, and Children's Books"
                  width={996}
                  height={556}
                  className="bookstore-hero-img"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

