"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function BlogHero() {
  return (
    <div className="blog-hero-section">
      {/* 1. Breadcrumb */}
      <nav className="blog-breadcrumb" aria-label="Breadcrumb">
        <ol className="breadcrumb-list">
          <li>
            <Link href="/" className="breadcrumb-link">
              Home
            </Link>
          </li>
          <li className="breadcrumb-separator">
            <ChevronRight size={14} />
          </li>
          <li className="breadcrumb-active" aria-current="page">
            Blog
          </li>
        </ol>
      </nav>

      {/* 2. Blog Hero Banner */}
      <div className="blog-hero">
        <div className="blog-hero-content">
          <span className="hero-pill-badge">Our Blog</span>
          <h1 className="blog-hero-title">
            Explore Knowledge <br />
            Through Our <span className="highlight-orange">Blog</span>
          </h1>
          <p className="blog-hero-desc">
            Discover insightful articles, book reviews, study tips, and educational
            resources to enrich your learning journey.
          </p>
        </div>

        <div className="blog-hero-visual">
          <div className="hero-img-wrapper">
            <img
              src="https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=800&auto=format&fit=crop"
              alt="Books and reading material"
              className="hero-img"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
