"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/app/components/common/Breadcrumb";
import {
  Search,
  MapPin,
  ShieldCheck,
  Award,
  Monitor,
  Users,
  Star,
  BookOpen,
  GraduationCap,
  Calendar,
  DollarSign,
  ChevronDown,
  ArrowRight,
  Sparkles,
  FlaskConical,
  Atom,
  Dna,
  BookCheck,
  Brain,
  Globe,
  Calculator,
  Video,
  UserCheck,
  RotateCcw,
  Filter,
  X,
} from "lucide-react";
import {
  TEACHERS_STATS,
  TEACHERS_DATA,
  SUBJECT_CATEGORIES,
  TEACHER_HOW_STEPS,
  STUDENT_TESTIMONIALS,
  TEACHER_FAQS,
  TeacherItem,
  StatItem,
  SubjectCategory,
  TeacherStepItem,
} from "./teachersData";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./teachers.css";

// --- CUSTOM FILTER DROPDOWN OPTIONS ---
const SUBJECT_OPTIONS = [
  { label: "ALL", value: "ALL" },
  { label: "SANSKRIT", value: "SANSKRIT" },
  { label: "HINDI", value: "HINDI" },
  { label: "ENGLISH", value: "ENGLISH" },
  { label: "MATH", value: "MATH" },
  { label: "COMPUTER", value: "COMPUTER" },
  { label: "PHYSICS", value: "PHYSICS" },
  { label: "CHEMISTRY", value: "CHEMISTRY" },
  { label: "BIOLOGY", value: "BIOLOGY" },
  { label: "ECONOMICS", value: "ECONOMICS" },
  { label: "CIVICS", value: "CIVICS" },
  { label: "HISTORY", value: "HISTORY" },
  { label: "GEOGRAPHY", value: "GEOGRAPHY" },
];

const CLASS_OPTIONS = [
  { label: "ALL", value: "ALL" },
  { label: "JUNIOR ", value: "JUNIOR" },
  { label: "SECONDARY", value: "SECONDARY" },
  { label: "HIGHER", value: "HIGHER" },
  { label: "COLLEGE", value: "COLLEGE" },
  { label: "UNIVERSITY", value: "UNIVERSITY" },
  { label: "COMPETITIVE", value: "COMPETITIVE" },
  { label: "LANGUAGE", value: "LANGUAGE" },
  { label: "EXTRA CURRICULAR", value: "EXTRA CURRICULAR" },
  { label: "SPIRITUAL", value: "SPIRITUAL" },
];

const CITY_OPTIONS = [
  { label: "ALL", value: "ALL" },
  { label: "AGRA", value: "AGRA" },
  { label: "MATHURA", value: "MATHURA" },
  { label: "DELHI", value: "DELHI" },
  { label: "LUCKNOW", value: "LUCKNOW" },
  { label: "JAIPUR", value: "JAIPUR" },
  { label: "VARANASI", value: "VARANASI" },
  { label: "PRAYAGRAJ", value: "PRAYAGRAJ" },
  { label: "KANPUR", value: "KANPUR" },
];

const MODE_OPTIONS = [
  { label: "ALL", value: "ALL" },
  { label: "ONLINE", value: "ONLINE" },
  { label: "OFFLINE", value: "OFFLINE" },
  { label: "BOTH", value: "BOTH" },
];

const BOARD_OPTIONS = [
  { label: "ALL", value: "ALL" },
  { label: "CBSE", value: "CBSE" },
  { label: "ICSE", value: "ICSE" },
  { label: "STATE BOARD", value: "STATE BOARD" },
  { label: "OTHER BOARD", value: "OTHER BOARD" },
  { label: "UNIVERSITY", value: "UNIVERSITY" },
  { label: "COMPETITION", value: "COMPETITION" },
];

const STUDY_MODE_OPTIONS = [
  { label: "ALL", value: "ALL" },
  { label: "HOME TUITION", value: "HOME TUITION" },
  { label: "COACHING", value: "COACHING" },
  { label: "ONLINE", value: "ONLINE" },
  { label: "PRIVATE INSTITUTE", value: "PRIVATE INSTITUTE" },
  { label: "GOVT. INSTITUTE", value: "GOVT. INSTITUTE" },
  { label: "GURUKUL", value: "GURUKUL" },
  { label: "OTHER", value: "OTHER" },
];

const SERVICE_OPTIONS = [
  { label: "ALL", value: "ALL" },
  { label: "FREE", value: "FREE" },
  { label: "PAID", value: "PAID" },
];

// --- CUSTOM REUSABLE DROPDOWN COMPONENT ---
interface DropdownOption {
  label: string;
  value: string;
}

interface CustomFilterDropdownProps {
  label: string;
  options: DropdownOption[];
  value: string;
  onChange: (val: string) => void;
  icon?: React.ReactNode;
}

function CustomFilterDropdown({ label, options, value, onChange, icon }: CustomFilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const selectedOpt = options.find((o) => o.value === value) || options[0];
  const isSelected = value !== "ALL";

  return (
    <div className={`custom-filter-dropdown ${isOpen ? "is-open" : ""} ${isSelected ? "has-value" : ""}`} ref={dropdownRef}>
      <button
        type="button"
        className="dropdown-trigger-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="trigger-left-content">
          {icon && <span className="dropdown-icon-prefix">{icon}</span>}
          <div className="dropdown-text-container">
            {!isSelected ? (
              <span className="dropdown-placeholder-text">{label}</span>
            ) : (
              <div className="dropdown-value-pair">
                <span className="dropdown-tiny-title">{label.replace("Select ", "")}</span>
                <span className="dropdown-selected-bold">{selectedOpt.label}</span>
              </div>
            )}
          </div>
        </div>
        <ChevronDown size={17} className={`dropdown-chevron ${isOpen ? "rotated" : ""}`} />
      </button>

      {isOpen && (
        <div className="dropdown-options-menu" role="listbox">
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <div
                key={opt.value}
                className={`dropdown-option-row ${active ? "active-selected" : ""}`}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                role="option"
                aria-selected={active}
              >
                <span>{opt.label}</span>
                {active && <span className="option-check-mark">✓</span>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function TeachersPageClient() {
  const router = useRouter();

  // Ripple state for "Book a Demo" button interaction
  const [demoRipple, setDemoRipple] = useState<{
    id: string;
    teacherId: string;
    x: number;
    y: number;
  } | null>(null);

  // Demo Booking Handler with ripple interaction & navigation
  const handleBookDemo = (
    e: React.MouseEvent<HTMLButtonElement>,
    teacherId: string
  ) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setDemoRipple({
      id: `${teacherId}-${Date.now()}`,
      teacherId,
      x,
      y,
    });

    // After click animation finishes (~300ms), smoothly navigate to /register-student/
    setTimeout(() => {
      router.push("/register-student/");
    }, 320);
  };
  const [searchQuery, setSearchQuery] = useState("");
  const [teacherIdFilter, setTeacherIdFilter] = useState("");
  const [studentIdFilter, setStudentIdFilter] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("ALL");
  const [classFilter, setClassFilter] = useState("ALL");
  const [cityFilter, setCityFilter] = useState("ALL");
  const [modeFilter, setModeFilter] = useState("ALL");
  const [boardFilter, setBoardFilter] = useState("ALL");
  const [studyModeFilter, setStudyModeFilter] = useState("ALL");
  const [serviceFilter, setServiceFilter] = useState("ALL");
  const [pincodeFilter, setPincodeFilter] = useState("");

  // Mobile Filter Drawer State
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  // Active filter count (out of the 10 filter fields)
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (teacherIdFilter.trim()) count++;
    if (studentIdFilter.trim()) count++;
    if (subjectFilter !== "ALL") count++;
    if (classFilter !== "ALL") count++;
    if (cityFilter !== "ALL") count++;
    if (modeFilter !== "ALL") count++;
    if (boardFilter !== "ALL") count++;
    if (studyModeFilter !== "ALL") count++;
    if (serviceFilter !== "ALL") count++;
    if (pincodeFilter.trim()) count++;
    return count;
  }, [
    teacherIdFilter,
    studentIdFilter,
    subjectFilter,
    classFilter,
    cityFilter,
    modeFilter,
    boardFilter,
    studyModeFilter,
    serviceFilter,
    pincodeFilter,
  ]);

  // Prevent background scrolling while the mobile drawer is open
  useEffect(() => {
    if (isMobileDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileDrawerOpen]);

  // Close drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileDrawerOpen) {
        setIsMobileDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileDrawerOpen]);

  // UI Interactive States
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");
  const [demoSuccessMessage, setDemoSuccessMessage] = useState<string | null>(null);

  const handleClearAll = () => {
    setSearchQuery("");
    setTeacherIdFilter("");
    setStudentIdFilter("");
    setSubjectFilter("ALL");
    setClassFilter("ALL");
    setCityFilter("ALL");
    setModeFilter("ALL");
    setBoardFilter("ALL");
    setStudyModeFilter("ALL");
    setServiceFilter("ALL");
    setPincodeFilter("");
  };

  // Dynamic Filtering Logic
  const filteredTeachers = useMemo(() => {
    return TEACHERS_DATA.filter((teacher) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = teacher.name.toLowerCase().includes(q);
        const matchesSub = teacher.subject.toLowerCase().includes(q);
        const matchesCat = (teacher.category || "").toLowerCase().includes(q);
        const matchesLoc = teacher.location.toLowerCase().includes(q);
        const matchesBio = (teacher.bio || "").toLowerCase().includes(q);
        if (!matchesName && !matchesSub && !matchesCat && !matchesLoc && !matchesBio) return false;
      }

      // 1b. Teacher Profile ID Filter
      if (teacherIdFilter.trim()) {
        const tid = teacherIdFilter.toLowerCase().trim();
        const matchesId = teacher.id.toLowerCase().includes(tid) || teacher.name.toLowerCase().includes(tid);
        if (!matchesId) return false;
      }

      // 1c. Student Profile ID Filter
      if (studentIdFilter.trim()) {
        const sid = studentIdFilter.toLowerCase().trim();
        const matchesSid = teacher.name.toLowerCase().includes(sid) || teacher.id.toLowerCase().includes(sid);
        if (!matchesSid) return false;
      }

      // 2. Subject Filter
      if (subjectFilter !== "ALL") {
        const sVal = subjectFilter.toUpperCase();
        const tSub = teacher.subject.toUpperCase();
        const tCat = (teacher.category || "").toUpperCase();
        const matchMath = (sVal === "MATH" || sVal === "MATHEMATICS") && (tSub.includes("MATH") || tCat.includes("MATH"));
        const matchSub = tSub.includes(sVal) || tCat.includes(sVal) || matchMath;
        if (!matchSub) return false;
      }

      // 3. Class Filter
      if (classFilter !== "ALL") {
        if (teacher.classLevel && teacher.classLevel.toUpperCase() !== classFilter.toUpperCase()) {
          return false;
        }
      }

      // 4. City Filter
      if (cityFilter !== "ALL") {
        if (teacher.location.toUpperCase() !== cityFilter.toUpperCase()) return false;
      }

      // 5. Teaching Mode Filter
      if (modeFilter !== "ALL") {
        const mVal = modeFilter.toUpperCase();
        const tMode = teacher.mode.toUpperCase();
        if (mVal === "ONLINE" && !tMode.includes("ONLINE")) return false;
        if (mVal === "OFFLINE" && !tMode.includes("OFFLINE")) return false;
        if (mVal === "BOTH" && !tMode.includes("ONLINE") && !tMode.includes("OFFLINE")) return false;
      }

      // 6. Board Filter
      if (boardFilter !== "ALL") {
        if (teacher.board && teacher.board.toUpperCase() !== boardFilter.toUpperCase()) return false;
      }

      // 7. Study Mode Filter
      if (studyModeFilter !== "ALL") {
        if (teacher.studyMode && teacher.studyMode.toUpperCase() !== studyModeFilter.toUpperCase()) return false;
      }

      // 8. Service Filter
      if (serviceFilter !== "ALL") {
        if (teacher.service && teacher.service.toUpperCase() !== serviceFilter.toUpperCase()) return false;
      }

      // 9. PIN Code Filter
      if (pincodeFilter.trim()) {
        if (teacher.pincode && !teacher.pincode.startsWith(pincodeFilter.trim())) return false;
      }

      return true;
    });
  }, [
    searchQuery,
    teacherIdFilter,
    studentIdFilter,
    subjectFilter,
    classFilter,
    cityFilter,
    modeFilter,
    boardFilter,
    studyModeFilter,
    serviceFilter,
    pincodeFilter,
  ]);


  // Scroll Helper
  const scrollToTeachers = () => {
    const el = document.getElementById("teachers-listing");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Icon Helper for Stats
  const renderStatIcon = (icon: StatItem["iconName"]) => {
    switch (icon) {
      case "verified":
        return <ShieldCheck size={26} aria-hidden="true" />;
      case "experience":
        return <Award size={26} aria-hidden="true" />;
      case "mode":
        return <Monitor size={26} aria-hidden="true" />;
      case "students":
        return <Users size={26} aria-hidden="true" />;
      default:
        return <ShieldCheck size={26} aria-hidden="true" />;
    }
  };

  // Icon Helper for Subjects
  const renderSubjectIcon = (icon: SubjectCategory["iconName"]) => {
    switch (icon) {
      case "math":
        return <Calculator size={26} aria-hidden="true" />;
      case "science":
        return <FlaskConical size={26} aria-hidden="true" />;
      case "physics":
        return <Atom size={26} aria-hidden="true" />;
      case "chemistry":
        return <FlaskConical size={26} aria-hidden="true" />;
      case "biology":
        return <Dna size={26} aria-hidden="true" />;
      case "english":
        return <BookCheck size={26} aria-hidden="true" />;
      case "reasoning":
        return <Brain size={26} aria-hidden="true" />;
      case "gk":
        return <Globe size={26} aria-hidden="true" />;
      default:
        return <BookOpen size={26} aria-hidden="true" />;
    }
  };

  // Icon Helper for How Steps
  const renderHowStepIcon = (icon: TeacherStepItem["iconName"]) => {
    switch (icon) {
      case "search":
        return <Search size={24} aria-hidden="true" />;
      case "compare":
        return <GraduationCap size={24} aria-hidden="true" />;
      case "demo":
        return <Video size={24} aria-hidden="true" />;
      case "learn":
        return <BookOpen size={24} aria-hidden="true" />;
      default:
        return <Search size={24} aria-hidden="true" />;
    }
  };

  return (
    <div className="teachers-page-wrapper">
      <div className="teachers-container">
        <Breadcrumb title="Teachers Near You" items={[{ label: "Teachers Near You" }]} noContainer />

        {/* Success Alert Toast */}
        {demoSuccessMessage && (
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
            ✓ {demoSuccessMessage}
          </div>
        )}

        {/* ==========================================
            1. HERO SECTION
           ========================================== */}
        <section className="teachers-hero" aria-label="Find Teachers Hero Banner">
          <div className="teachers-hero-content">
            <div className="teachers-hero-badge">
              <Sparkles size={14} className="field-icon" aria-hidden="true" />
              <span>Find the Right Teacher</span>
            </div>

            <h1 className="teachers-hero-title">
              Teachers <span className="highlight-orange">Near You</span>
            </h1>

            <p className="teachers-hero-desc">
              Connect with experienced and verified teachers near you and start
              learning with the right guidance.
            </p>

            <form
              className="teachers-hero-search-box"
              onSubmit={(e) => {
                e.preventDefault();
                scrollToTeachers();
              }}
            >
              <div className="search-field-item">
                <Search size={18} className="field-icon" aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Search by subject, teacher name or course"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="field-divider" />

              <div className="search-field-item">
                <MapPin size={18} className="field-icon" aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Enter your city or location"
                  value={cityFilter === "ALL" ? "" : cityFilter}
                  onChange={(e) => setCityFilter(e.target.value.toUpperCase() || "ALL")}
                />
              </div>

              <button type="submit" className="btn-hero-search">
                <span>Find Teachers</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="teachers-hero-visual">
            <img
              src="/img/teachers-near-you-hero.jpg"
              alt="Teacher explaining math geometry formulas to students in a modern classroom"
              className="teachers-hero-img"
              width={620}
              height={415}
            />
          </div>
        </section>

        {/* ==========================================
            2. TRUST / FEATURE STATS
           ========================================== */}
        <section className="trust-stats-section" aria-label="Trust & Quality Stats">
          <div className="stats-grid" role="list">
            {TEACHERS_STATS.map((stat) => (
              <div key={stat.id} className="stat-card" role="listitem">
                <div className="stat-icon-box">{renderStatIcon(stat.iconName)}</div>
                <div className="stat-info">
                  <h3 className="stat-title">{stat.title}</h3>
                  <p className="stat-subtitle">{stat.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==========================================
            2B. REGISTRATION CTA (BETWEEN STATS & FILTERS)
           ========================================== */}
        <section className="teachers-registration-cta" aria-label="Join Community Call to Action">
          <div className="registration-cta-content">
            <div className="registration-cta-icon-box" aria-hidden="true">
              <GraduationCap size={24} />
            </div>

            <div className="registration-cta-text">
              <h2 className="registration-cta-heading">
                Ready to Start Your <span className="highlight-orange">Learning Journey?</span>
              </h2>
              <p className="registration-cta-desc">
                Join our learning community and connect with the right teachers and students.
              </p>
            </div>
          </div>

          <div className="registration-cta-actions">
            <Link href="/register-teacher/" className="btn-reg-cta btn-reg-cta-teacher">
              <span>Register as Teacher</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <Link href="/register-student/" className="btn-reg-cta btn-reg-cta-student">
              <span>Register as Student</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* ==========================================
            3. SEARCH & FILTER SECTION
           ========================================== */}
        <section className="filter-section" aria-label="Search & Filter Teachers">
          <div className="filter-header-row">
            <div>
              <h2 className="filter-heading">Find Your Perfect Teacher</h2>
              <p className="filter-subheading">Select from subject, class, city, mode and budget to find verified tutors near you</p>
            </div>
            <button
              type="button"
              className="btn-clear-filters desktop-only"
              onClick={handleClearAll}
              title="Clear all filters"
            >
              <RotateCcw size={14} /> Clear All
            </button>
          </div>

          {/* Mobile Search & Filter Trigger Row (Shown only on mobile screens) */}
          <div className="mobile-search-filter-row">
            <div className="filter-search-half mobile-search-half">
              <Search size={18} className="field-icon" aria-hidden="true" />
              <input
                type="text"
                placeholder="Search teachers by name or subject..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-inline"
                  onClick={() => setSearchQuery("")}
                  title="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <button
              type="button"
              className="btn-mobile-filter-trigger"
              onClick={() => setIsMobileDrawerOpen(true)}
              aria-label="Open Filters"
            >
              <Filter size={16} />
              <span>Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
            </button>
          </div>

          {/* Desktop Filter Layout (Unchanged for desktop, hidden on mobile) */}
          <div className="filter-card-container desktop-filters-container">
            {/* Top Search Row: Main Search Bar (50%) + Teacher Profile ID (25%) + Student Profile ID (25%) */}
            <div className="filter-top-search-row">
              {/* Main Search Bar (Half Width) */}
              <div className="filter-search-half">
                <Search size={18} className="field-icon" aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Search teacher by name, subject, skill or course..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear-inline"
                    onClick={() => setSearchQuery("")}
                    title="Clear search"
                  >
                    ×
                  </button>
                )}
                <button
                  type="button"
                  className="btn-filter-search-submit"
                  onClick={scrollToTeachers}
                >
                  <Search size={15} />
                  <span className="btn-search-text-full">Search Teachers</span>
                  <span className="btn-search-text-short">Search</span>
                </button>
              </div>

              {/* Teacher Profile ID Input */}
              <div className={`filter-id-card-box ${teacherIdFilter ? "has-value" : ""}`}>
                <div className="filter-id-icon-circle">
                  <UserCheck size={17} aria-hidden="true" />
                </div>
                <div className="filter-id-input-group">
                  <span className="filter-id-tiny-title">TEACHER PROFILE ID</span>
                  <input
                    type="text"
                    placeholder="Type Teacher's Profile ID..."
                    value={teacherIdFilter}
                    onChange={(e) => setTeacherIdFilter(e.target.value)}
                  />
                </div>
                {teacherIdFilter && (
                  <button
                    type="button"
                    className="id-clear-inline"
                    onClick={() => setTeacherIdFilter("")}
                    title="Clear Teacher ID search"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Student Profile ID Input */}
              <div className={`filter-id-card-box ${studentIdFilter ? "has-value" : ""}`}>
                <div className="filter-id-icon-circle">
                  <GraduationCap size={17} aria-hidden="true" />
                </div>
                <div className="filter-id-input-group">
                  <span className="filter-id-tiny-title">STUDENT PROFILE ID</span>
                  <input
                    type="text"
                    placeholder="Type Student's Profile ID..."
                    value={studentIdFilter}
                    onChange={(e) => setStudentIdFilter(e.target.value)}
                  />
                </div>
                {studentIdFilter && (
                  <button
                    type="button"
                    className="id-clear-inline"
                    onClick={() => setStudentIdFilter("")}
                    title="Clear Student ID search"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            {/* 4-Column Balanced Grid for 8 Filters */}
            <div className="filter-grid-layout-4">
              {/* 1. Subject */}
              <CustomFilterDropdown
                label="Select Subject"
                options={SUBJECT_OPTIONS}
                value={subjectFilter}
                onChange={setSubjectFilter}
                icon={<BookOpen size={18} />}
              />

              {/* 2. Class */}
              <CustomFilterDropdown
                label="Select Class"
                options={CLASS_OPTIONS}
                value={classFilter}
                onChange={setClassFilter}
                icon={<GraduationCap size={18} />}
              />

              {/* 3. City */}
              <CustomFilterDropdown
                label="Select City"
                options={CITY_OPTIONS}
                value={cityFilter}
                onChange={setCityFilter}
                icon={<MapPin size={18} />}
              />

              {/* 4. Teaching Mode */}
              <CustomFilterDropdown
                label="Select Teaching Mode"
                options={MODE_OPTIONS}
                value={modeFilter}
                onChange={setModeFilter}
                icon={<Monitor size={18} />}
              />

              {/* 5. Board / Competition */}
              <CustomFilterDropdown
                label="Select Board / Competition"
                options={BOARD_OPTIONS}
                value={boardFilter}
                onChange={setBoardFilter}
                icon={<Award size={18} />}
              />

              {/* 6. Study Mode */}
              <CustomFilterDropdown
                label="Select Study Mode"
                options={STUDY_MODE_OPTIONS}
                value={studyModeFilter}
                onChange={setStudyModeFilter}
                icon={<Users size={18} />}
              />

              {/* 7. Service */}
              <CustomFilterDropdown
                label="Select Service"
                options={SERVICE_OPTIONS}
                value={serviceFilter}
                onChange={setServiceFilter}
                icon={<DollarSign size={18} />}
              />

              {/* 8. PIN Code Input */}
              <div className={`filter-pincode-box ${pincodeFilter ? "has-value" : ""}`}>
                <span className="pincode-icon-prefix"><MapPin size={18} aria-hidden="true" /></span>
                <div className="pincode-input-group">
                  {pincodeFilter && <span className="pincode-tiny-title">PIN CODE</span>}
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="Enter PIN Code"
                    value={pincodeFilter}
                    onChange={(e) => setPincodeFilter(e.target.value.replace(/\D/g, ""))}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Right-Side Sliding Filter Drawer Overlay */}
          <div
            className={`mobile-filter-drawer-overlay ${isMobileDrawerOpen ? "open" : ""}`}
            onClick={() => setIsMobileDrawerOpen(false)}
            aria-hidden="true"
          />

          {/* Mobile Right-Side Sliding Filter Drawer (85-90% width) */}
          <aside
            className={`mobile-filter-drawer ${isMobileDrawerOpen ? "open" : ""}`}
            aria-label="Filter Teachers"
            role="dialog"
            aria-modal="true"
          >
            {/* Drawer Header */}
            <div className="mobile-drawer-header">
              <div className="mobile-drawer-header-left">
                <Filter size={18} className="drawer-header-icon" aria-hidden="true" />
                <h3 className="mobile-drawer-title">
                  Filter
                  {activeFilterCount > 0 && (
                    <span className="mobile-drawer-count-badge">({activeFilterCount})</span>
                  )}
                </h3>
              </div>
              <button
                type="button"
                className="mobile-drawer-close-btn"
                onClick={() => setIsMobileDrawerOpen(false)}
                aria-label="Close filters drawer"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Drawer Scrollable Body with the Exact 10 Existing Filters */}
            <div className="mobile-drawer-body">
              {/* 1. Teacher Profile ID */}
              <div className="mobile-drawer-field-item">
                <div className={`filter-id-card-box ${teacherIdFilter ? "has-value" : ""}`}>
                  <div className="filter-id-icon-circle">
                    <UserCheck size={17} aria-hidden="true" />
                  </div>
                  <div className="filter-id-input-group">
                    <span className="filter-id-tiny-title">TEACHER PROFILE ID</span>
                    <input
                      type="text"
                      placeholder="Type Teacher's Profile ID..."
                      value={teacherIdFilter}
                      onChange={(e) => setTeacherIdFilter(e.target.value)}
                    />
                  </div>
                  {teacherIdFilter && (
                    <button
                      type="button"
                      className="id-clear-inline"
                      onClick={() => setTeacherIdFilter("")}
                      title="Clear Teacher ID search"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>

              {/* 2. Student Profile ID */}
              <div className="mobile-drawer-field-item">
                <div className={`filter-id-card-box ${studentIdFilter ? "has-value" : ""}`}>
                  <div className="filter-id-icon-circle">
                    <GraduationCap size={17} aria-hidden="true" />
                  </div>
                  <div className="filter-id-input-group">
                    <span className="filter-id-tiny-title">STUDENT PROFILE ID</span>
                    <input
                      type="text"
                      placeholder="Type Student's Profile ID..."
                      value={studentIdFilter}
                      onChange={(e) => setStudentIdFilter(e.target.value)}
                    />
                  </div>
                  {studentIdFilter && (
                    <button
                      type="button"
                      className="id-clear-inline"
                      onClick={() => setStudentIdFilter("")}
                      title="Clear Student ID search"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>

              {/* 3. Subject */}
              <div className="mobile-drawer-field-item">
                <CustomFilterDropdown
                  label="Select Subject"
                  options={SUBJECT_OPTIONS}
                  value={subjectFilter}
                  onChange={setSubjectFilter}
                  icon={<BookOpen size={18} />}
                />
              </div>

              {/* 4. Class */}
              <div className="mobile-drawer-field-item">
                <CustomFilterDropdown
                  label="Select Class"
                  options={CLASS_OPTIONS}
                  value={classFilter}
                  onChange={setClassFilter}
                  icon={<GraduationCap size={18} />}
                />
              </div>

              {/* 5. City */}
              <div className="mobile-drawer-field-item">
                <CustomFilterDropdown
                  label="Select City"
                  options={CITY_OPTIONS}
                  value={cityFilter}
                  onChange={setCityFilter}
                  icon={<MapPin size={18} />}
                />
              </div>

              {/* 6. Teaching Mode */}
              <div className="mobile-drawer-field-item">
                <CustomFilterDropdown
                  label="Select Teaching Mode"
                  options={MODE_OPTIONS}
                  value={modeFilter}
                  onChange={setModeFilter}
                  icon={<Monitor size={18} />}
                />
              </div>

              {/* 7. Board / Competition */}
              <div className="mobile-drawer-field-item">
                <CustomFilterDropdown
                  label="Select Board / Competition"
                  options={BOARD_OPTIONS}
                  value={boardFilter}
                  onChange={setBoardFilter}
                  icon={<Award size={18} />}
                />
              </div>

              {/* 8. Study Mode */}
              <div className="mobile-drawer-field-item">
                <CustomFilterDropdown
                  label="Select Study Mode"
                  options={STUDY_MODE_OPTIONS}
                  value={studyModeFilter}
                  onChange={setStudyModeFilter}
                  icon={<Users size={18} />}
                />
              </div>

              {/* 9. Service */}
              <div className="mobile-drawer-field-item">
                <CustomFilterDropdown
                  label="Select Service"
                  options={SERVICE_OPTIONS}
                  value={serviceFilter}
                  onChange={setServiceFilter}
                  icon={<DollarSign size={18} />}
                />
              </div>

              {/* 10. PIN Code */}
              <div className="mobile-drawer-field-item">
                <div className={`filter-pincode-box ${pincodeFilter ? "has-value" : ""}`}>
                  <span className="pincode-icon-prefix">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <div className="pincode-input-group">
                    {pincodeFilter && <span className="pincode-tiny-title">PIN CODE</span>}
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      placeholder="Enter PIN Code"
                      value={pincodeFilter}
                      onChange={(e) => setPincodeFilter(e.target.value.replace(/\D/g, ""))}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer with Clear All & Apply Filters */}
            <div className="mobile-drawer-footer">
              <button
                type="button"
                className="btn-drawer-clear"
                onClick={handleClearAll}
                title="Clear all filters"
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Clear All</span>
              </button>

              <button
                type="button"
                className="btn-drawer-apply"
                onClick={() => {
                  setIsMobileDrawerOpen(false);
                  scrollToTeachers();
                }}
              >
                <span>Apply Filters</span>
                {activeFilterCount > 0 && <span>({activeFilterCount})</span>}
              </button>
            </div>
          </aside>
        </section>

        {/* ==========================================
            4. TEACHER LISTING & CARDS
           ========================================== */}
        <section
          id="teachers-listing"
          className="teachers-listing-section"
          aria-labelledby="teachers-listing-heading"
        >
          <div className="listing-header-row">
            <div className="listing-title-wrap">
              <h2 id="teachers-listing-heading" className="listing-title">
                Teachers Near You
              </h2>
              <span className="results-count">
                {filteredTeachers.length} teacher{filteredTeachers.length !== 1 ? "s" : ""} available
              </span>
            </div>

            <div className="d-flex align-items-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  handleClearAll();
                }}
                className="btn-view-all-teachers btn-view-all-primary"
              >
                View All
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  handleClearAll();
                }}
                className="btn-view-all-teachers"
              >
                Reset Filters →
              </button>
            </div>
          </div>

          {filteredTeachers.length > 0 ? (
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={24}
              slidesPerView={4}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              breakpoints={{
                320: { slidesPerView: 1, spaceBetween: 16 },
                640: { slidesPerView: 2, spaceBetween: 16 },
                992: { slidesPerView: 3, spaceBetween: 20 },
                1200: { slidesPerView: 4, spaceBetween: 24 },
              }}
              className="teachers-swiper-slider py-2 pb-5"
            >
              {filteredTeachers.map((teacher) => (
                <SwiperSlide key={teacher.id} style={{ height: "auto" }}>
                  <article className="teacher-card h-100" role="listitem">
                    <div className="teacher-avatar-wrapper">
                      <img
                        src={teacher.avatarUrl}
                        alt={teacher.name}
                        className="teacher-avatar-img"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = "/img/team/01.jpg";
                        }}
                      />

                      {teacher.verified && (
                        <span className="verified-badge">
                          <ShieldCheck size={13} aria-hidden="true" />
                          Verified
                        </span>
                      )}

                      <span className="mode-badge">{teacher.mode}</span>
                    </div>

                    <div className="teacher-info">
                      <h3 className="teacher-name">{teacher.name}</h3>
                      <span className="teacher-subject-tag">{teacher.subject}</span>

                      <div className="teacher-rating-row">
                        <Star size={14} className="rating-star" aria-hidden="true" />
                        <span className="rating-score">{teacher.rating}</span>
                        <span className="reviews-count">({teacher.reviewsCount} Reviews)</span>
                      </div>

                      <div className="teacher-details-list">
                        <div className="detail-item">
                          <Calendar size={14} className="detail-icon" aria-hidden="true" />
                          <span>{teacher.experience}</span>
                        </div>

                        <div className="detail-item">
                          <MapPin size={14} className="detail-icon" aria-hidden="true" />
                          <span>{teacher.location}</span>
                        </div>

                        <div className="detail-item">
                          <Monitor size={14} className="detail-icon" aria-hidden="true" />
                          <span>{teacher.mode}</span>
                        </div>
                      </div>

                      <div className="teacher-price-row">
                        <span className="price-label">Starting</span>
                        <span className="price-amount">₹{teacher.price}/hr</span>
                      </div>

                      <div className="teacher-actions">
                        <Link
                          href={`/teachers/${teacher.id}`}
                          className="btn-view-profile"
                          aria-label={`View Profile of ${teacher.name}`}
                        >
                          View Profile
                        </Link>

                        <a
                          href={`https://wa.me/917669697444?text=${encodeURIComponent(
                            `Hello, I would like to enquire about teacher ${teacher.name} (${teacher.subject})`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-whatsapp-chat"
                          aria-label={`Chat with ${teacher.name} on WhatsApp`}
                        >
                          <i className="fa-brands fa-whatsapp" style={{ fontSize: "16px" }} />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="no-teachers-found">
              <h3 className="no-teachers-title">No Teachers Found</h3>
              <p className="no-teachers-desc">
                Try adjusting your search query, location, or subject filter.
              </p>
            </div>
          )}
        </section>

        {/* ==========================================
            5. SUBJECT CATEGORIES
           ========================================== */}
        <section
          className="subject-categories-section"
          aria-labelledby="subject-categories-heading"
        >
          <div className="section-header-center">
            <h2 id="subject-categories-heading" className="section-title">
              Find Teachers by Subject
            </h2>
            <div className="section-divider" aria-hidden="true" />
          </div>

          <div className="subjects-grid" role="list">
            {SUBJECT_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="subject-card"
                role="listitem"
                onClick={() => {
                  setSubjectFilter(cat.name === "Science" ? "Science" : cat.name);
                  scrollToTeachers();
                }}
              >
                <div className="subject-icon-box">
                  {renderSubjectIcon(cat.iconName)}
                </div>

                <h3 className="subject-name">{cat.name}</h3>
                <span className="subject-link">
                  <span>Find Teachers</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ==========================================
            6. HOW IT WORKS
           ========================================== */}
        <section
          className="how-it-works-teachers-section"
          aria-labelledby="how-it-works-teachers-heading"
        >
          <div className="section-header-center">
            <h2 id="how-it-works-teachers-heading" className="section-title">
              How It Works
            </h2>
            <div className="section-divider" aria-hidden="true" />
          </div>

          <div className="teacher-how-grid" role="list">
            {TEACHER_HOW_STEPS.map((step) => (
              <div key={step.id} className="teacher-how-card" role="listitem">
                <span className="step-num-badge">{step.stepNumber}</span>
                <div className="step-icon-box">{renderHowStepIcon(step.iconName)}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ==========================================
            7. TESTIMONIALS SECTION
           ========================================== */}
        <section
          className="testimonials-section"
          aria-labelledby="testimonials-heading"
        >
          <div className="section-header-center">
            <h2 id="testimonials-heading" className="section-title">
              What Students Say
            </h2>
            <div className="section-divider" aria-hidden="true" />
          </div>

          <div className="testimonials-grid" role="list">
            {STUDENT_TESTIMONIALS.map((test) => (
              <article key={test.id} className="testimonial-card" role="listitem">
                <div className="testimonial-stars">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>

                <p className="testimonial-comment">&quot;{test.comment}&quot;</p>

                <div className="student-info-row">
                  <img
                    src={test.avatarUrl}
                    alt={test.name}
                    className="student-avatar"
                  />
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
            8. FAQ ACCORDION SECTION
           ========================================== */}
        <section className="faq-section" aria-labelledby="faq-heading">
          <div className="section-header-center">
            <h2 id="faq-heading" className="section-title">
              Frequently Asked Questions
            </h2>
            <div className="section-divider" aria-hidden="true" />
          </div>

          <div className="faq-accordion-list">
            {TEACHER_FAQS.map((faq) => {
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

      </div>
    </div>
  );
}
