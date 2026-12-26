"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Breadcrumb from "@/app/components/common/Breadcrumb";
import {
  Sparkles,
  ArrowRight,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Users,
  UserCheck,
  Award,
  Play,
  Camera,
  Image as ImageIcon,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  FEATURED_MOMENTS,
  GALLERY_HIGHLIGHTS,
  MOMENTS_INSPIRE,
  GalleryItem,
} from "./galleryData";
import "./gallery.css";

export default function GalleryPageClient() {
  // Category Filter State
  const [activeCategory, setActiveCategory] = useState<string>("All");

  // Lightbox Modal State
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Dynamic Filtering Logic
  const filteredGalleryItems = useMemo(() => {
    if (activeCategory === "All") {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Current Active Lightbox Item
  const activeLightboxItem = useMemo(() => {
    if (lightboxIndex === null) return null;
    return filteredGalleryItems[lightboxIndex] || null;
  }, [lightboxIndex, filteredGalleryItems]);

  // Lightbox Handlers
  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrevLightbox = useCallback(() => {
    if (lightboxIndex === null || filteredGalleryItems.length === 0) return;
    setLightboxIndex((prev) =>
      prev !== null && prev > 0 ? prev - 1 : filteredGalleryItems.length - 1
    );
  }, [lightboxIndex, filteredGalleryItems.length]);

  const handleNextLightbox = useCallback(() => {
    if (lightboxIndex === null || filteredGalleryItems.length === 0) return;
    setLightboxIndex((prev) =>
      prev !== null && prev < filteredGalleryItems.length - 1 ? prev + 1 : 0
    );
  }, [lightboxIndex, filteredGalleryItems.length]);

  // Keyboard Event Listeners for Lightbox (ESC, Left, Right)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") {
        handleCloseLightbox();
      } else if (e.key === "ArrowLeft") {
        handlePrevLightbox();
      } else if (e.key === "ArrowRight") {
        handleNextLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, handlePrevLightbox, handleNextLightbox]);

  // Scroll Helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Helper to render stat icon
  const renderStatIcon = (iconName: string) => {
    switch (iconName) {
      case "events":
        return <Calendar size={24} aria-hidden="true" />;
      case "students":
        return <Users size={24} aria-hidden="true" />;
      case "teachers":
        return <UserCheck size={24} aria-hidden="true" />;
      case "years":
        return <Award size={24} aria-hidden="true" />;
      default:
        return <Camera size={24} aria-hidden="true" />;
    }
  };

  return (
    <div className="gallery-page-wrapper">
      <div className="gallery-container">
        <Breadcrumb title="Gallery" items={[{ label: "Gallery" }]} noContainer />

        {/* ==========================================
            1. HERO SECTION
           ========================================== */}
        <section className="gallery-hero" aria-label="Gallery Hero Banner">
          <div className="gallery-hero-content">
            <div className="gallery-hero-badge">
              <Sparkles size={14} aria-hidden="true" />
              <span>Our Memories</span>
            </div>

            <h1 className="gallery-hero-title">
              Explore Our <span className="highlight-orange">Gallery</span>
            </h1>

            <p className="gallery-hero-desc">
              Explore memorable moments from our classrooms, events, workshops,
              seminars and student activities.
            </p>

            <button
              type="button"
              className="btn-primary-hero"
              onClick={() => scrollToSection("main-gallery")}
            >
              <span>View All Photos</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="gallery-hero-collage" aria-hidden="true">
            <div className="collage-item collage-img-main">
              <img
                src="/img/libs-img/g1.png"
                alt="Saraswatam Library & Book Stacks"
              />
            </div>
            <div className="collage-item collage-img-top-right">
              <img
                src="/img/libs-img/g3.png"
                alt="Saraswatam Mentorship & Guidance"
              />
            </div>
            <div className="collage-item collage-img-bottom-left">
              <img
                src="/img/libs-img/g2.png"
                alt="Saraswatam Inventory & Storage"
              />
            </div>
            <div className="collage-item collage-img-bottom-right">
              <img
                src="/img/libs-img/g4.png"
                alt="Saraswatam Store Counter"
              />
            </div>
          </div>
        </section>

        {/* ==========================================
            2. GALLERY CATEGORY FILTER
           ========================================== */}
        <section
          id="main-gallery"
          className="gallery-filter-section"
          aria-label="Gallery Category Filter"
        >
          <div className="section-header-center">
            <h2 className="section-title">
              Explore Our <span className="highlight-orange">Moments</span>
            </h2>
            <div className="section-divider" aria-hidden="true" />
          </div>

          <div className="filter-pills-bar" role="tablist">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
                role="tab"
                aria-selected={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* ==========================================
            3. MAIN IMAGE GALLERY (MASONRY GRID)
           ========================================== */}
        <section className="gallery-grid-section" aria-label="Main Photo Gallery">
          <div className="gallery-grid" role="list">
            {filteredGalleryItems.length > 0 ? (
              filteredGalleryItems.map((item, index) => (
                <div
                  key={item.id}
                  className={`gallery-card aspect-${item.aspect}`}
                  role="listitem"
                  onClick={() => handleOpenLightbox(index)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handleOpenLightbox(index);
                    }
                  }}
                  aria-label={`View photo: ${item.title}`}
                >
                  <span className="gallery-badge-top">{item.category}</span>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="gallery-card-img"
                    loading="lazy"
                  />
                  <div className="gallery-card-overlay">
                    <span className="overlay-cat">{item.category}</span>
                    <h3 className="overlay-title">{item.title}</h3>
                    <div className="btn-view-circle">
                      <Eye size={18} aria-hidden="true" />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "48px 20px" }}>
                <ImageIcon size={40} style={{ color: "#94A3B8", marginBottom: "12px" }} />
                <h3>No photos found in &quot;{activeCategory}&quot;</h3>
                <p style={{ color: "#64748B" }}>Try selecting another category like &quot;All&quot; or &quot;Events&quot;.</p>
              </div>
            )}
          </div>
        </section>

        {/* ==========================================
            4. LIGHTBOX MODAL
           ========================================== */}
        {lightboxIndex !== null && activeLightboxItem && (
          <div
            className="lightbox-modal-overlay"
            onClick={handleCloseLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${activeLightboxItem.title}`}
          >
            <div
              className="lightbox-content-container"
              onClick={(e) => e.stopPropagation()} // Prevent backdrop close when clicking content
            >
              <button
                type="button"
                className="lightbox-btn-close"
                onClick={handleCloseLightbox}
                aria-label="Close Lightbox Preview"
              >
                <X size={22} />
              </button>

              <div className="lightbox-image-wrap">
                <button
                  type="button"
                  className="lightbox-btn-arrow lightbox-btn-prev"
                  onClick={handlePrevLightbox}
                  aria-label="Previous Image"
                >
                  <ChevronLeft size={28} />
                </button>

                <img
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title}
                  className="lightbox-img-large"
                />

                <button
                  type="button"
                  className="lightbox-btn-arrow lightbox-btn-next"
                  onClick={handleNextLightbox}
                  aria-label="Next Image"
                >
                  <ChevronRight size={28} />
                </button>
              </div>

              <div className="lightbox-caption-bar">
                <div className="caption-meta">
                  <span className="caption-cat">{activeLightboxItem.category}</span>
                  <h3 className="caption-title">{activeLightboxItem.title}</h3>
                </div>
                <span className="caption-index">
                  {lightboxIndex + 1} / {filteredGalleryItems.length}
                </span>
              </div>
            </div>
          </div>
        )}




        {/* ==========================================
            8. FINAL CTA SECTION
           ========================================== */}
        <section className="gallery-cta-section" aria-label="Gallery Call to Action">
          <div className="cta-content-left">
            <div className="cta-icon-box">
              <Camera size={32} aria-hidden="true" />
            </div>

            <div className="cta-text">
              <h2 className="cta-title-main">Every Picture Tells a Story</h2>
              <p className="cta-desc-main">
                Discover the moments, achievements and experiences that make our learning community special.
              </p>
            </div>
          </div>

          <div className="cta-btns-right">
            <button
              type="button"
              className="btn-cta-explore"
              onClick={() => scrollToSection("main-gallery")}
            >
              <span>Explore Gallery</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
