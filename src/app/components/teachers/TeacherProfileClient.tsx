"use client";

import React, { useState } from "react";
import Link from "next/link";
import Breadcrumb from "@/app/components/common/Breadcrumb";
import {
  ArrowLeft,
  MessageSquare,
  Check,
  GraduationCap,
  Star,
  Calendar,
  Lightbulb,
  MapPin,
  Monitor,
  BookOpen,
} from "lucide-react";
import { TEACHERS_DATA } from "./teachersData";
import "./teachers.css";

interface TeacherProfileClientProps {
  id: string;
}

export default function TeacherProfileClient({ id }: TeacherProfileClientProps) {
  const teacherId = id || "teacher-8";

  // Find teacher by ID or fallback to Pranab Das
  const existingTeacher = TEACHERS_DATA.find((t) => t.id === teacherId);

  // Active tab state: "about" | "reviews"
  const [activeTab, setActiveTab] = useState<"about" | "reviews">("about");
  const [contactSuccess, setContactSuccess] = useState(false);

  // Exact Pranab Das data as specified in requirements
  const teacher = {
    name: "Pranab Das",
    designation: "AI Strategist | Founder Agentic |\nEx Jio, Walmart",
    totalStudents: "3,912",
    reviewsCount: 47,
    avatarUrl: existingTeacher?.avatarUrl || "/img/teacher/01.png",
    bioParagraphs: [
      "Pranab Das is an AI strategy and transformation leader with 20+ years of experience helping enterprises build and scale technology-driven businesses.",
      "He is the Founder of Agentic, an enterprise AI company focused on Agentic AI solutions, private LLM architectures, and AI transformation platforms. He is the creator of EAGLE (Enterprise Augmented GenAI & LLM Engine), a modular architecture designed to help organizations deploy secure AI agents integrated with enterprise data, systems, and workflows.",
      "Pranab has held leadership roles at organizations including Reliance Jio, Aliaxis, Walmart, Tesco, and Infosys, where he led large-scale digital commerce platforms.",
    ],
  };

  const handleContactClick = () => {
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
    }, 4000);
  };

  return (
    <div className="teacher-profile-page-wrapper">
      <div className="teacher-profile-container">
        <Breadcrumb
          title={teacher.name}
          items={[
            { label: "Teachers Near You", href: "/teachers-near-you" },
            { label: teacher.name },
          ]}
          noContainer
        />
        {/* Success Alert Toast */}
        {contactSuccess && (
          <div className="contact-toast-alert" role="alert">
            <Check size={18} /> Contact request sent to {teacher.name}!
          </div>
        )}

        {/* Back Link */}
        <div className="teacher-profile-top-bar">
          <Link href="/teachers-near-you/" className="btn-back-to-teachers">
            <ArrowLeft size={16} /> Back to Teachers
          </Link>
        </div>

        {/* 1. TEACHER PROFILE HERO CARD */}
        <div className="teacher-profile-hero-card">
          {/* Subtle Decorative Floral/Lotus Pattern SVG Overlay on the RIGHT */}
          <div className="hero-decorative-floral" aria-hidden="true">
            <svg
              width="240"
              height="200"
              viewBox="0 0 240 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M180 20C140 50 130 110 160 160C190 210 240 180 240 180C240 180 210 130 210 90C210 50 240 20 240 20C240 20 200 10 180 20Z"
                fill="#DE9443"
                fillOpacity="0.07"
              />
              <path
                d="M120 40C90 70 85 120 110 160C135 200 180 170 180 170C180 170 155 125 155 90C155 55 180 40 180 40C180 40 145 25 120 40Z"
                fill="#DE9443"
                fillOpacity="0.05"
              />
              <path
                d="M200 90C170 90 140 120 140 150C140 180 170 190 170 190C170 190 180 160 195 140C210 120 230 110 230 110C230 110 215 90 200 90Z"
                fill="#DE9443"
                fillOpacity="0.06"
              />
            </svg>
          </div>

          <div className="hero-content-flex">
            {/* Left Group: Avatar + Details */}
            <div className="hero-left-group">
              {/* Profile Image */}
              <div className="teacher-hero-avatar-ring">
                <img
                  src={teacher.avatarUrl}
                  alt={teacher.name}
                  className="teacher-hero-avatar-img"
                />
              </div>

              {/* Teacher Information */}
              <div className="teacher-hero-info">
                <h1 className="teacher-hero-name">{teacher.name}</h1>
                <p className="teacher-hero-designation">
                  AI Strategist | Founder Agentic |<br />
                  Ex Jio, Walmart
                </p>

                {/* Teacher Stats */}
                <div className="teacher-hero-stats-row">
                  <div className="hero-stat-item">
                    <GraduationCap size={16} className="stat-orange-icon" />
                    <div className="stat-text-group">
                      <span className="stat-label-tiny">Total students</span>
                      <span className="stat-value-bold">{teacher.totalStudents}</span>
                    </div>
                  </div>

                  <div className="hero-stat-divider" />

                  <div className="hero-stat-item">
                    <Star size={16} className="stat-orange-icon" fill="#DE9443" />
                    <div className="stat-text-group">
                      <span className="stat-label-tiny">Reviews</span>
                      <span className="stat-value-bold">{teacher.reviewsCount}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Action: Contact Button */}
            <div className="hero-right-action">
              <button
                type="button"
                className="btn-contact-teacher-pill"
                onClick={handleContactClick}
              >
                <MessageSquare size={16} /> Contact Teacher
              </button>
            </div>
          </div>
        </div>

        {/* 2. TABS BAR */}
        <div className="teacher-profile-tabs-bar">
          <button
            type="button"
            className={`tab-btn-item ${activeTab === "about" ? "active" : ""}`}
            onClick={() => setActiveTab("about")}
          >
            About
          </button>
          <button
            type="button"
            className={`tab-btn-item ${activeTab === "reviews" ? "active" : ""}`}
            onClick={() => setActiveTab("reviews")}
          >
            Reviews
          </button>
        </div>

        {/* 3. MAIN CONTENT GRID (2 COLUMNS) */}
        <div className="teacher-profile-main-grid">
          {/* LEFT COLUMN */}
          <div className="teacher-grid-left-col">
            {activeTab === "about" ? (
              /* ABOUT ME CARD */
              <div className="teacher-about-me-card">
                <h2 className="card-serif-title">About me</h2>
                <div className="about-bio-content">
                  {teacher.bioParagraphs.map((para, index) => (
                    <p key={index} className="about-bio-paragraph">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            ) : (
              /* REVIEWS CONTENT CARD */
              <div className="teacher-about-me-card">
                <h2 className="card-serif-title">Reviews ({teacher.reviewsCount})</h2>
                <div className="reviews-summary-list">
                  <div className="reviews-overall-box">
                    <div className="rating-big-score">
                      <span className="score-num">4.9</span>
                      <div className="stars-row">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill="#DE9443" color="#DE9443" />
                        ))}
                      </div>
                      <span className="reviews-subtext">Based on 47 verified student reviews</span>
                    </div>
                  </div>

                  {/* Sample Reviews */}
                  <div className="sample-review-item">
                    <div className="reviewer-header">
                      <div className="reviewer-avatar">RK</div>
                      <div>
                        <h4 className="reviewer-name">Rahul K.</h4>
                        <div className="reviewer-stars">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={13} fill="#DE9443" color="#DE9443" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="review-comment">
                      "Pranab sir's AI strategy sessions gave me clarity on enterprise architectures. Outstanding practical insights!"
                    </p>
                  </div>

                  <div className="sample-review-item">
                    <div className="reviewer-header">
                      <div className="reviewer-avatar">PS</div>
                      <div>
                        <h4 className="reviewer-name">Priya S.</h4>
                        <div className="reviewer-stars">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={13} fill="#DE9443" color="#DE9443" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="review-comment">
                      "Excellent guidance on GenAI platforms. Highly recommended for professionals looking to transition to AI leadership."
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN */}
          <div className="teacher-grid-right-col">
            {/* QUICK INFO CARD */}
            <div className="teacher-quick-info-card">
              <h2 className="card-serif-title">Quick Info</h2>

              <div className="quick-info-rows">
                {/* Row 1: Experience */}
                <div className="quick-info-row">
                  <div className="quick-info-icon-badge">
                    <Calendar size={18} />
                  </div>
                  <div className="quick-info-text">
                    <span className="quick-info-label">Experience</span>
                    <span className="quick-info-value">20+ Years</span>
                  </div>
                </div>

                {/* Row 2: Specialization */}
                <div className="quick-info-row">
                  <div className="quick-info-icon-badge">
                    <Lightbulb size={18} />
                  </div>
                  <div className="quick-info-text">
                    <span className="quick-info-label">Specialization</span>
                    <span className="quick-info-value">AI Strategy & Transformation</span>
                  </div>
                </div>

                {/* Row 3: Location */}
                <div className="quick-info-row">
                  <div className="quick-info-icon-badge">
                    <MapPin size={18} />
                  </div>
                  <div className="quick-info-text">
                    <span className="quick-info-label">Location</span>
                    <span className="quick-info-value">Bengaluru, India</span>
                  </div>
                </div>

                {/* Row 4: Work Mode */}
                <div className="quick-info-row">
                  <div className="quick-info-icon-badge">
                    <Monitor size={18} />
                  </div>
                  <div className="quick-info-text">
                    <span className="quick-info-label">Work Mode</span>
                    <span className="quick-info-value">Online / Offline</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

