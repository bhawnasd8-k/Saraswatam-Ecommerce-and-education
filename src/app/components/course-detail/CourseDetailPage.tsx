"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Star,
  Users,
  Clock,
  Calendar,
  ChevronDown,
  Play,
  PlayCircle,
  Tv,
  Calculator,
  Brain,
  BookOpen,
  Globe,
  X,
  Volume2,
  Maximize2,
  CheckCircle,
} from "lucide-react";
import { COURSE_DETAIL_DATA, LessonItem, CourseSection } from "./courseDetailData";
import "./course-detail.css";

export default function CourseDetailPage({ slug }: { slug?: string } = {}) {
  // Accordion state: by default, first section (Quantitative Aptitude) is open
  const [openSections, setOpenSections] = useState<string[]>([COURSE_DETAIL_DATA.sections[0].id]);

  // Video preview modal state
  const [activePreviewLesson, setActivePreviewLesson] = useState<{
    lesson: LessonItem;
    categoryTitle: string;
  } | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Toggle section accordion
  const toggleSection = (sectionId: string) => {
    setOpenSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActivePreviewLesson(null);
      }
    };
    if (activePreviewLesson) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePreviewLesson]);

  // Section icon resolver
  const renderSectionIcon = (iconName: CourseSection["iconName"]) => {
    switch (iconName) {
      case "calculator":
        return <Calculator size={22} aria-hidden="true" />;
      case "brain":
        return <Brain size={22} aria-hidden="true" />;
      case "book":
        return <BookOpen size={22} aria-hidden="true" />;
      case "globe":
        return <Globe size={22} aria-hidden="true" />;
      default:
        return <BookOpen size={22} aria-hidden="true" />;
    }
  };

  const course = COURSE_DETAIL_DATA;

  return (
    <main className="course-detail-wrapper">
      <div className="course-detail-container">
        {/* Breadcrumb Navigation */}
        <nav className="course-breadcrumb-bar" aria-label="Breadcrumb">
          <ol className="course-breadcrumb-list">
            <li>
              <Link href="/" className="breadcrumb-link">
                Home
              </Link>
            </li>
            <li className="breadcrumb-sep">/</li>
            <li>
              <Link href="/buy-book-learn-free" className="breadcrumb-link">
                Courses
              </Link>
            </li>
            <li className="breadcrumb-sep">/</li>
            <li className="breadcrumb-current" aria-current="page">
              {course.title}
            </li>
          </ol>
        </nav>

        {/* =========================================================
            1. TOP COURSE HERO INFORMATION CARD
           ========================================================= */}
        <section className="course-hero-card" aria-label="Course Overview">
          {/* Large Competitive Exam Master Book Thumbnail */}
          <div className="course-hero-thumbnail-wrap">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="course-hero-img"
              loading="eager"
            />
          </div>

          {/* Right Column: Information & Metadata (NO Price, Buy Now, Wishlist, Share) */}
          <div className="course-hero-content">
            {/* Fixed Class Timing Badge (Top-Right on Desktop, Repositioned Naturally on Mobile) */}
            <div className="course-hero-class-time-badge">
              <Clock size={14} className="class-time-icon" aria-hidden="true" />
              <span className="class-time-text">Valid for 1 Year After Purchase
              </span>
            </div>

            <h1 className="course-main-title">{course.title}</h1>

            {/* Metadata Badges Row */}
            <div className="course-meta-pills-row">
              {/* Rating */}
              <div className="course-meta-pill pill-rating">
                <Star size={14} className="star-icon" aria-hidden="true" />
                <span>{course.rating}</span>
              </div>

              {/* Students Count */}
              <div className="course-meta-pill">
                <Users size={14} className="meta-icon" aria-hidden="true" />
                <span>{course.studentsCount}</span>
              </div>

              {/* Duration */}
              <div className="course-meta-pill">
                <Clock size={14} className="meta-icon" aria-hidden="true" />
                <span>{course.duration}</span>
              </div>

              {/* Updated Date */}
              <div className="course-meta-pill">
                <Calendar size={14} className="meta-icon" aria-hidden="true" />
                <span>Updated: {course.updatedDate}</span>
              </div>
            </div>

            {/* Short Course Description */}
            <p className="course-main-desc">{course.description}</p>
          </div>
        </section>

        {/* =========================================================
            2. COURSE CONTENT SECTION
           ========================================================= */}
        <section className="course-content-section" aria-label="Course Curriculum">
          {/* Navigation Tab Bar */}
          <div className="content-nav-bar">
            <div className="content-nav-tabs">
              <button type="button" className="content-tab-btn active">
                <PlayCircle size={18} className="tab-icon" aria-hidden="true" />
                <span>Course Content</span>
              </button>
            </div>

            {/* Total Lessons Badge */}
            <div className="total-lessons-pill">
              <Tv size={15} aria-hidden="true" />
              <span>Total {course.totalLessons} Lessons</span>
            </div>
          </div>

          {/* 4 Competitive Exam Category Accordions */}
          <div className="course-sections-accordion">
            {course.sections.map((section) => {
              const isExpanded = openSections.includes(section.id);

              return (
                <div
                  key={section.id}
                  className={`section-accordion-card ${isExpanded ? "expanded" : ""}`}
                >
                  {/* Category Header */}
                  <button
                    type="button"
                    className="section-accordion-header"
                    onClick={() => toggleSection(section.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`section-panel-${section.id}`}
                  >
                    <div className="section-header-left">
                      <div className="section-icon-box">
                        {renderSectionIcon(section.iconName)}
                      </div>
                      <h2 className="section-title-text">{section.title}</h2>
                    </div>

                    <div className="section-header-right">
                      <span className="section-lesson-count">
                        {section.lessonsCount} Lessons
                      </span>
                      <ChevronDown
                        size={18}
                        className={`section-chevron ${isExpanded ? "rotated" : ""}`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {/* Expandable Lesson Rows List */}
                  {isExpanded && (
                    <div
                      id={`section-panel-${section.id}`}
                      className="section-lessons-list"
                      role="region"
                      aria-labelledby={section.id}
                    >
                      {section.lessons.map((lesson) => (
                        <div key={lesson.id} className="lesson-row-card">
                          {/* Left: Actual Thumbnail with Play Overlay + Lesson Name */}
                          <div className="lesson-row-left">
                            <div
                              className="lesson-thumbnail-wrap"
                              onClick={() => {
                                setActivePreviewLesson({
                                  lesson,
                                  categoryTitle: section.title,
                                });
                                setIsPlaying(true);
                              }}
                              title={`Preview ${lesson.title}`}
                            >
                              <img
                                src={lesson.thumbnail}
                                alt={lesson.title}
                                className="lesson-thumb-img"
                                loading="lazy"
                              />
                              <div className="thumbnail-play-overlay">
                                <div className="thumb-play-circle">
                                  <Play size={11} fill="currentColor" />
                                </div>
                              </div>
                            </div>

                            <h3 className="lesson-title">{lesson.title}</h3>
                          </div>

                          {/* Right: Preview Button + Duration */}
                          <div className="lesson-row-right">
                            <button
                              type="button"
                              className="btn-lesson-preview"
                              onClick={() => {
                                setActivePreviewLesson({
                                  lesson,
                                  categoryTitle: section.title,
                                });
                                setIsPlaying(true);
                              }}
                              aria-label={`Preview lesson: ${lesson.title}`}
                            >
                              <Play size={12} fill="currentColor" className="preview-play-icon" />
                              <span>Preview</span>
                            </button>

                            <div className="lesson-duration">
                              <Clock size={13} className="clock-icon" aria-hidden="true" />
                              <span>{lesson.duration}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* =========================================================
          3. INTERACTIVE VIDEO PREVIEW MODAL
         ========================================================= */}
      {activePreviewLesson && (
        <div
          className="course-modal-overlay"
          onClick={() => setActivePreviewLesson(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
        >
          <div
            className="course-preview-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="modal-header-bar">
              <div className="modal-lesson-info">
                <span className="modal-cat-tag">
                  {activePreviewLesson.categoryTitle}
                </span>
                <h3 id="preview-modal-title" className="modal-title-text">
                  {activePreviewLesson.lesson.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setActivePreviewLesson(null)}
                aria-label="Close Preview"
              >
                <X size={18} />
              </button>
            </div>

            {/* Video Player Area */}
            <div className="modal-player-wrap">
              <img
                src={activePreviewLesson.lesson.thumbnail}
                alt={activePreviewLesson.lesson.title}
                className="modal-poster-img"
              />
              <div className="modal-player-overlay">
                <button
                  type="button"
                  className="modal-big-play-btn"
                  onClick={() => setIsPlaying(!isPlaying)}
                  aria-label={isPlaying ? "Pause Preview" : "Play Preview"}
                >
                  <Play size={28} fill="#ffffff" />
                </button>
                <p style={{ margin: 0, fontSize: "14px", fontWeight: 600 }}>
                  {isPlaying ? "Playing Lesson Preview Sample..." : "Paused"}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="modal-footer-bar">
              <div className="modal-duration-tag">
                <Clock size={14} />
                <span>Lesson Length: {activePreviewLesson.lesson.duration}</span>
              </div>
              <button
                type="button"
                className="btn-lesson-preview"
                onClick={() => setActivePreviewLesson(null)}
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
