"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Breadcrumb from "@/app/components/common/Breadcrumb";
import {
  UserCheck,
  GraduationCap,
  Sparkles,
  ChevronDown,
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertCircle,
  Search,
  ArrowRight,
  ArrowLeft,
  X,
  Info,
  ShieldAlert,
} from "lucide-react";
import "./registration.css";

// --- OPTIONS DEFINITIONS ---
const GENDER_OPTIONS = ["Male", "Female", "Other"];

const COUNTRY_OPTIONS = ["All", "Other Country"];
const STATE_OPTIONS = ["All", "Other State"];
const CITY_OPTIONS = ["All", "Other City"];

const CLASS_OPTIONS = [
  "Junior (Nur-5)",
  "Secondary (Class 6-10)",
  "Higher (11-12)",
  "College  (Graduation Degree)",
  "University  (POST Graduate )",
  "Competition (all types)",
  "Language",
  "Extra Curricular",
  "Spiritual",
  "Other",



];

const TEACHER_SUBJECT_OPTIONS = [
  "Sanskrit",
  "Hindi",
  "English",
  "Math",
  "Computer",
  "Physics",
  "Chemistry",
  "Biology",
  "Economics",
  "Civics",
  "History",
  "Geography",
  "Commerce",
  "Sociology",
  "Pol Science",
  "Language",
  "Yoga",
  "Music",
  "Dance",
  "Drawing",
  "Karate / Judo / Martial Arts",
  "Other",
];

const TEACHING_MODE_OPTIONS = [
  "Home Tuition",
  "Coaching",
  "Online",
  "Private Institute",
  "Govt. Institute",
  "Gurukul",
  "Other",
];

const BOARD_OPTIONS = [
  "All",
  "CBSE",
  "ICSE",
  "State Board",
  "Other Board",
  "University",
];

const SERVICE_OPTIONS = ["Free", "Paid"];

// --- REUSABLE CUSTOM DROPDOWN ---
interface CustomFormDropdownProps {
  label?: string;
  placeholder: string;
  options: string[];
  selected: string | string[];
  onChange: (val: any) => void;
  isMulti?: boolean;
  otherValue?: string;
  onOtherChange?: (val: string) => void;
  otherPlaceholder?: string;
}

function CustomFormDropdown({
  label,
  placeholder,
  options,
  selected,
  onChange,
  isMulti = false,
  otherValue,
  onOtherChange,
  otherPlaceholder,
}: CustomFormDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [internalOtherValue, setInternalOtherValue] = useState("");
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

  const hasValue = isMulti
    ? (selected as string[]).length > 0
    : Boolean(selected);

  const isOther = isMulti
    ? Array.isArray(selected) &&
    selected.some(
      (item) => typeof item === "string" && item.toLowerCase().includes("other")
    )
    : typeof selected === "string" && selected.toLowerCase().includes("other");

  const currentOtherVal = otherValue !== undefined ? otherValue : internalOtherValue;

  const handleOtherChange = (val: string) => {
    if (otherValue === undefined) {
      setInternalOtherValue(val);
    }
    onOtherChange?.(val);
  };

  const getDerivedPlaceholder = () => {
    if (otherPlaceholder) return otherPlaceholder;
    if (typeof selected === "string") {
      const s = selected.toLowerCase();
      if (s.includes("country")) return "Enter Country Name";
      if (s.includes("state")) return "Enter State Name";
      if (s.includes("city")) return "Enter City Name";
      if (s.includes("board")) return "Enter Board Name";
      if (s.includes("gender")) return "Enter Gender";
      if (s.includes("class")) return "Enter Class Name";
      if (s.includes("subject")) return "Enter Subject Name";
      if (s.includes("mode")) return "Enter Teaching Mode";
    }
    const cleanField = placeholder
      .replace(/Select\s+/i, "")
      .replace(/\(Multi-select\)/i, "")
      .trim();
    return cleanField ? `Enter ${cleanField}` : "Please specify other...";
  };

  const displaySelectedText = () => {
    if (isMulti) {
      const arr = selected as string[];
      if (arr.length === 0) return null;
      if (arr.length === 1) return arr[0];
      return `${arr[0]} (+${arr.length - 1} more)`;
    }
    return selected as string;
  };

  const toggleOption = (opt: string) => {
    if (isMulti) {
      const current = (selected as string[]) || [];
      if (current.includes(opt)) {
        onChange(current.filter((item) => item !== opt));
      } else {
        onChange([...current, opt]);
      }
    } else {
      onChange(opt);
      setIsOpen(false);
    }
  };

  return (
    <div className="custom-dropdown-field-wrapper">
      <div
        className={`custom-form-dropdown ${isOpen ? "is-open" : ""} ${hasValue ? "has-value" : ""}`}
        ref={dropdownRef}
      >
        <button
          type="button"
          className="dropdown-trigger"
          onClick={() => setIsOpen(!isOpen)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          {hasValue ? (
            <span className="dropdown-selected-text">{displaySelectedText()}</span>
          ) : (
            <span className="dropdown-placeholder">{placeholder}</span>
          )}
          <ChevronDown size={17} className="dropdown-chevron-icon" />
        </button>

        {isOpen && (
          <div className="dropdown-menu-list" role="listbox">
            {options.map((opt) => {
              const isSelected = isMulti
                ? (selected as string[])?.includes(opt)
                : selected === opt;

              return (
                <div
                  key={opt}
                  className={`dropdown-item-row ${isSelected ? "selected" : ""}`}
                  onClick={() => toggleOption(opt)}
                  role="option"
                  aria-selected={isSelected}
                >
                  {isMulti ? (
                    <label className="dropdown-checkbox-label">
                      <span className={`custom-checkbox ${isSelected ? "checked" : ""}`}>
                        {isSelected && "✓"}
                      </span>
                      <span>{opt}</span>
                    </label>
                  ) : (
                    <>
                      <span>{opt}</span>
                      {isSelected && <span style={{ color: "var(--theme, #de9443)", fontWeight: "bold" }}>✓</span>}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {isOther && (
        <div className="dropdown-other-input-container">
          <input
            type="text"
            className="dropdown-other-input"
            placeholder={getDerivedPlaceholder()}
            value={currentOtherVal}
            onChange={(e) => handleOtherChange(e.target.value)}
            required
            autoFocus
          />
        </div>
      )}
    </div>
  );
}

interface RegistrationPageClientProps {
  initialType?: "teacher" | "student";
}

export default function RegistrationPageClient({
  initialType,
}: RegistrationPageClientProps = {}) {
  const pathname = usePathname();
  const router = useRouter();

  const getInitialType = (): "teacher" | "student" => {
    if (initialType) return initialType;
    if (pathname?.includes("register-student")) return "student";
    if (pathname?.includes("register-teacher")) return "teacher";
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const queryType = params.get("type") || params.get("role");
      if (queryType === "student") return "student";
      if (queryType === "teacher") return "teacher";
    }
    return "teacher";
  };

  // Main Tab State: "teacher" | "student"
  const [regType, setRegType] = useState<"teacher" | "student">(getInitialType);

  useEffect(() => {
    if (initialType) {
      setRegType(initialType);
    } else if (pathname?.includes("register-student")) {
      setRegType("student");
    } else if (pathname?.includes("register-teacher")) {
      setRegType("teacher");
    } else if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const queryType = params.get("type") || params.get("role");
      if (queryType === "student") {
        setRegType("student");
      } else if (queryType === "teacher") {
        setRegType("teacher");
      }
    }
  }, [initialType, pathname]);

  // Stepper state for teacher registration (1 to 4)
  const [currentStep, setCurrentStep] = useState<number>(1);

  // --- TEACHER FORM STATE ---
  const [teacherData, setTeacherData] = useState({
    teacherName: "",
    firstName: "",
    lastName: "",
    gender: "",
    otherGender: "",
    dob: "",
    age: "",
    contactNo: "",
    whatsappNo: "",
    email: "",
    country: "All",
    otherCountry: "",
    state: "All",
    otherState: "",
    city: "All",
    otherCity: "",
    pincode: "",
    about: "",
    selectedClasses: [] as string[],
    otherClass: "",
    selectedSubjects: [] as string[],
    otherSubject: "",
    selectedModes: [] as string[],
    otherMode: "",
    board: "All",
    otherBoard: "",
    service: "Paid",
  });

  // Photo / Doc Upload state
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [profilePhotoPreview, setProfilePhotoPreview] = useState<string | null>(null);

  const [govtIdDoc, setGovtIdDoc] = useState<File | null>(null);
  const [govtIdPreview, setGovtIdPreview] = useState<string | null>(null);

  const [educationDoc, setEducationDoc] = useState<File | null>(null);
  const [educationDocPreview, setEducationDocPreview] = useState<string | null>(null);

  // --- STUDENT FORM STATE ---
  const [studentData, setStudentData] = useState({
    firstName: "",
    lastName: "",
    studentName: "",
    selectedClass: "",
    otherClass: "",
    gender: "",
    otherGender: "",
    dob: "",
    mobileNumber: "",
    email: "",
    country: "All",
    otherCountry: "",
    state: "All",
    otherState: "",
    city: "All",
    otherCity: "",
    pincode: "",
  });

  const [studentPhoto, setStudentPhoto] = useState<File | null>(null);
  const [studentPhotoPreview, setStudentPhotoPreview] = useState<string | null>(null);

  // Alert toast
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Registration Fee payment state
  const [isFeePaid, setIsFeePaid] = useState(false);
  const [isStudentFeePaid, setIsStudentFeePaid] = useState(false);

  const handlePayFee = () => {
    setIsFeePaid(true);
    setSuccessToast("Payment of ₹1 completed successfully!");
    setTimeout(() => setSuccessToast(null), 4000);
  };

  const handlePayStudentFee = () => {
    setIsStudentFeePaid(true);
    setSuccessToast("Payment of ₹1 completed successfully!");
    setTimeout(() => setSuccessToast(null), 4000);
  };

  // Handlers for File Selection
  const handlePhotoUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    target: "teacher" | "student" | "govt" | "education"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    if (target === "teacher") {
      setProfilePhoto(file);
      setProfilePhotoPreview(url);
    } else if (target === "govt") {
      setGovtIdDoc(file);
      setGovtIdPreview(url);
    } else if (target === "education") {
      setEducationDoc(file);
      setEducationDocPreview(url);
    } else {
      setStudentPhoto(file);
      setStudentPhotoPreview(url);
    }
  };

  // Submit Handler
  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();

    if (regType === "teacher") {
      const registeredName =
        (teacherData.teacherName || `${teacherData.firstName} ${teacherData.lastName}`).trim() ||
        "Rajesh Sharma";
      const resolvedState =
        teacherData.state && teacherData.state !== "All"
          ? teacherData.state
          : teacherData.otherState || "Uttar Pradesh";
      const resolvedCity =
        teacherData.city && teacherData.city !== "All"
          ? teacherData.city
          : teacherData.otherCity || "Varanasi";

      try {
        localStorage.setItem(
          "saraswatam_registered_teacher",
          JSON.stringify({
            name: registeredName,
            dob: teacherData.dob || "15/08/1986",
            mobile: teacherData.contactNo || "+91 98765 43210",
            state: resolvedState,
            town: resolvedCity,
            pincode: teacherData.pincode || "221001",
            photoUrl: profilePhotoPreview || "/img/teacher/01.png",
            profileId: "SWT2025-" + Math.floor(100000 + Math.random() * 900000).toString().slice(0, 6),
          })
        );
      } catch {
        // ignore
      }

      setSuccessToast("🎉 Teacher Registration submitted successfully! Redirecting to ID Card...");
      setTimeout(() => {
        router.push("/teacher-id-card/");
      }, 800);
    } else {
      const studentFullName =
        (studentData.studentName || `${studentData.firstName} ${studentData.lastName}`).trim() ||
        "Aarav Sharma";
      const resolvedState =
        studentData.state && studentData.state !== "All"
          ? studentData.state
          : studentData.otherState || "Uttar Pradesh";
      const resolvedCity =
        studentData.city && studentData.city !== "All"
          ? studentData.city
          : studentData.otherCity || "Varanasi";

      try {
        localStorage.setItem(
          "saraswatam_registered_student",
          JSON.stringify({
            name: studentFullName,
            fatherName: "Rajesh Sharma",
            dob: studentData.dob || "12/04/2008",
            mobile: studentData.mobileNumber || "+91 98765 43210",
            state: resolvedState,
            town: resolvedCity,
            pincode: studentData.pincode || "221001",
            photoUrl: studentPhotoPreview || "/img/saraswatam/student-portrait.jpg",
            profileId: "SWS2025-" + Math.floor(100000 + Math.random() * 900000).toString().slice(0, 6),
          })
        );
      } catch {
        // ignore
      }

      setSuccessToast("🎉 Student Registration submitted successfully! Redirecting to Teacher Registration...");
      setTimeout(() => {
        router.push("/register-teacher/");
      }, 800);
    }
  };

  return (
    <div className="registration-page-wrapper">
      <div className="registration-container">
        <Breadcrumb
          title="Member Registration"
          items={[{ label: "Registration" }]}
          noContainer
        />
        {/* Success Alert Toast */}
        {successToast && (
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
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
            role="alert"
          >
            <CheckCircle2 size={18} /> {successToast}
          </div>
        )}

        {/* ==========================================
            1. HERO & TYPE TABS
           ========================================== */}
        <section className="registration-hero-header">
          <div className="registration-badge-pill">
            <Sparkles size={14} />
            <span>Join Saraswatam Network</span>
          </div>

          <h1 className="registration-title">
            Registration <span className="highlight-orange">Portal</span>
          </h1>
          <p className="registration-subtitle">Create your Saraswatam profile</p>

          {/* Registration Type Selector */}
          <div className="registration-tabs-container" role="tablist">
            <button
              type="button"
              className={`registration-type-tab ${regType === "teacher" ? "active" : ""}`}
              onClick={() => setRegType("teacher")}
              role="tab"
              aria-selected={regType === "teacher"}
            >
              <UserCheck size={18} /> Teacher Registration
            </button>

            <button
              type="button"
              className={`registration-type-tab ${regType === "student" ? "active" : ""}`}
              onClick={() => setRegType("student")}
              role="tab"
              aria-selected={regType === "student"}
            >
              <GraduationCap size={18} /> Student Registration
            </button>
          </div>
        </section>

        {/* ==========================================
            2. TEACHER REGISTRATION FORM CARD
           ========================================== */}
        {regType === "teacher" ? (
          <div className="registration-form-card">
            {/* Step Progress Bar */}
            <div className="registration-stepper">
              <div className="stepper-line-background" />
              <div
                className="stepper-line-progress"
                style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
              />

              <div
                className={`step-node ${currentStep >= 1 ? "active" : ""} ${currentStep > 1 ? "completed" : ""}`}
                onClick={() => setCurrentStep(1)}
              >
                <div className="step-number-circle">{currentStep > 1 ? "✓" : "1"}</div>
                <span className="step-label">Personal Details</span>
              </div>

              <div
                className={`step-node ${currentStep >= 2 ? "active" : ""} ${currentStep > 2 ? "completed" : ""}`}
                onClick={() => setCurrentStep(2)}
              >
                <div className="step-number-circle">{currentStep > 2 ? "✓" : "2"}</div>
                <span className="step-label">Teaching Details</span>
              </div>

              <div
                className={`step-node ${currentStep >= 3 ? "active" : ""} ${currentStep > 3 ? "completed" : ""}`}
                onClick={() => setCurrentStep(3)}
              >
                <div className="step-number-circle">{currentStep > 3 ? "✓" : "3"}</div>
                <span className="step-label">Profile & Documents</span>
              </div>

              <div
                className={`step-node ${currentStep >= 4 ? "active" : ""}`}
                onClick={() => setCurrentStep(4)}
              >
                <div className="step-number-circle">4</div>
                <span className="step-label">Review & Fee</span>
              </div>
            </div>

            <form onSubmit={handleSubmitRegistration}>
              {/* STEP 1: TEACHER PERSONAL DETAILS */}
              {currentStep === 1 && (
                <div>
                  <div className="form-section-header">
                    <h2 className="form-section-title">Teacher Personal Details</h2>
                    <p className="form-section-desc">Create your teacher profile and connect with students.</p>
                  </div>

                  <div className="form-grid-2">
                    {/* 1. Profile ID Placeholder */}
                    {/* <div>
                      <label className="form-label">Profile ID No.</label>
                      <input
                        type="text"
                        className="form-input-text read-only-field"
                        value="Will be automatically generated"
                        disabled
                        readOnly
                      />
                      <span className="form-helper-text">
                        Format: 2 WORD FIRST NAME + 2 WORD LAST NAME + 4 DIGIT 0–9 NUMBER
                      </span>
                    </div> */}

                    {/* 2. Teacher's Name */}
                    {/* <div>
                      <label className="form-label">
                        Teacher's Name <span className="required-star">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-input-text"
                        placeholder="Enter full name"
                        value={teacherData.teacherName}
                        onChange={(e) => setTeacherData({ ...teacherData, teacherName: e.target.value })}
                        required
                      />
                    </div> */}

                    {/* 3. First Name */}
                    <div>
                      <label className="form-label">
                        Full Name <span className="required-star">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-input-text"
                        placeholder="Enter first name"
                        value={teacherData.firstName}
                        onChange={(e) => setTeacherData({ ...teacherData, firstName: e.target.value })}
                        required
                      />
                    </div>

                    {/* 4. Last Name */}
                    <div>
                      <label className="form-label">
                        Father's Name <span className="required-star">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-input-text"
                        placeholder="Enter Father's name"
                        value={teacherData.lastName}
                        onChange={(e) => setTeacherData({ ...teacherData, lastName: e.target.value })}
                        required
                      />
                    </div>

                    {/* 5. Gender */}
                    <div>
                      <label className="form-label">
                        Gender <span className="required-star">*</span>
                      </label>
                      <CustomFormDropdown
                        placeholder="Select Gender"
                        options={GENDER_OPTIONS}
                        selected={teacherData.gender}
                        onChange={(val) =>
                          setTeacherData((prev) => ({
                            ...prev,
                            gender: val,
                            ...(val.toLowerCase().includes("other") ? {} : { otherGender: "" }),
                          }))
                        }
                        otherValue={teacherData.otherGender}
                        onOtherChange={(val) => setTeacherData((prev) => ({ ...prev, otherGender: val }))}
                        otherPlaceholder="Please specify gender"
                      />
                    </div>

                    {/* 6. Date of Birth */}
                    <div>
                      <label className="form-label">
                        Date of Birth <span className="required-star">*</span>
                      </label>
                      <input
                        type="date"
                        className="form-input-text"
                        value={teacherData.dob}
                        max={new Date().toISOString().split("T")[0]}
                        onChange={(e) => {
                          const val = e.target.value;
                          let calculatedAge = teacherData.age;
                          if (val) {
                            const birthDate = new Date(val);
                            const today = new Date();
                            let age = today.getFullYear() - birthDate.getFullYear();
                            const m = today.getMonth() - birthDate.getMonth();
                            if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
                              age--;
                            }
                            if (age > 0) calculatedAge = String(age);
                          }
                          setTeacherData({
                            ...teacherData,
                            dob: val,
                            age: calculatedAge,
                          });
                        }}
                        required
                      />
                    </div>

                    {/* 6. Age */}
                    <div>
                      <label className="form-label">
                        Age <span className="required-star">*</span>
                      </label>
                      <input
                        type="number"
                        min={18}
                        max={90}
                        className="form-input-text"
                        placeholder="Enter age"
                        value={teacherData.age}
                        onChange={(e) => setTeacherData({ ...teacherData, age: e.target.value })}
                        required
                      />
                    </div>

                    {/* 7. Contact Number */}
                    <div>
                      <label className="form-label">
                        Contact No. <span className="required-star">*</span>
                      </label>
                      <input
                        type="tel"
                        className="form-input-text"
                        placeholder="Enter contact number"
                        value={teacherData.contactNo}
                        onChange={(e) => setTeacherData({ ...teacherData, contactNo: e.target.value })}
                        required
                      />
                    </div>

                    {/* 8. WhatsApp Number */}
                    <div>
                      <label className="form-label">
                        WhatsApp No. <span className="required-star">*</span>
                      </label>
                      <input
                        type="tel"
                        className="form-input-text"
                        placeholder="Enter WhatsApp number"
                        value={teacherData.whatsappNo}
                        onChange={(e) => setTeacherData({ ...teacherData, whatsappNo: e.target.value })}
                        required
                      />
                    </div>

                    {/* 9. Email */}
                    <div>
                      <label className="form-label">
                        Email ID <span className="required-star">*</span>
                      </label>
                      <input
                        type="email"
                        className="form-input-text"
                        placeholder="Enter email address"
                        value={teacherData.email}
                        onChange={(e) => setTeacherData({ ...teacherData, email: e.target.value })}
                        required
                      />
                    </div>

                    {/* 10. Country */}
                    <div>
                      <label className="form-label">Country</label>
                      <CustomFormDropdown
                        placeholder="Select Country"
                        options={COUNTRY_OPTIONS}
                        selected={teacherData.country}
                        onChange={(val) =>
                          setTeacherData((prev) => ({
                            ...prev,
                            country: val,
                            ...(val.toLowerCase().includes("other") ? {} : { otherCountry: "" }),
                          }))
                        }
                        otherValue={teacherData.otherCountry}
                        onOtherChange={(val) => setTeacherData((prev) => ({ ...prev, otherCountry: val }))}
                        otherPlaceholder="Enter Country Name"
                      />
                    </div>

                    {/* 11. State */}
                    <div>
                      <label className="form-label">State</label>
                      <CustomFormDropdown
                        placeholder="Select State"
                        options={STATE_OPTIONS}
                        selected={teacherData.state}
                        onChange={(val) =>
                          setTeacherData((prev) => ({
                            ...prev,
                            state: val,
                            ...(val.toLowerCase().includes("other") ? {} : { otherState: "" }),
                          }))
                        }
                        otherValue={teacherData.otherState}
                        onOtherChange={(val) => setTeacherData((prev) => ({ ...prev, otherState: val }))}
                        otherPlaceholder="Enter State Name"
                      />
                    </div>

                    {/* 12. City */}
                    <div>
                      <label className="form-label">City</label>
                      <CustomFormDropdown
                        placeholder="Select City"
                        options={CITY_OPTIONS}
                        selected={teacherData.city}
                        onChange={(val) =>
                          setTeacherData((prev) => ({
                            ...prev,
                            city: val,
                            ...(val.toLowerCase().includes("other") ? {} : { otherCity: "" }),
                          }))
                        }
                        otherValue={teacherData.otherCity}
                        onOtherChange={(val) => setTeacherData((prev) => ({ ...prev, otherCity: val }))}
                        otherPlaceholder="Enter City Name"
                      />
                    </div>

                    {/* 13. PIN Code */}
                    <div>
                      <label className="form-label">
                        PIN Code <span className="form-label-optional">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        className="form-input-text"
                        placeholder="Enter PIN Code"
                        value={teacherData.pincode}
                        onChange={(e) => setTeacherData({ ...teacherData, pincode: e.target.value.replace(/\D/g, "") })}
                      />
                    </div>

                    {/* 14. About Yourself */}
                    <div className="form-group-full">
                      <label className="form-label">Description / About Yourself</label>
                      <textarea
                        className="form-textarea"
                        placeholder="Teacher will write here about yourself and your teaching."
                        value={teacherData.about}
                        onChange={(e) => setTeacherData({ ...teacherData, about: e.target.value })}
                      />
                      <span className="form-helper-text">
                        Tell students about yourself, your teaching experience, subjects and teaching approach.
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: TEACHING DETAILS */}
              {currentStep === 2 && (
                <div>
                  <div className="form-section-header">
                    <h2 className="form-section-title">Teaching Information</h2>
                    <p className="form-section-desc">Specify your classes, subjects, modes and board preferences.</p>
                  </div>

                  <div className="form-grid-2">
                    {/* 1. Class */}
                    <div className="form-group-full">
                      <label className="form-label">Class</label>
                      <CustomFormDropdown
                        placeholder="Select Classes (Multi-select)"
                        options={CLASS_OPTIONS}
                        selected={teacherData.selectedClasses}
                        onChange={(val) => setTeacherData({ ...teacherData, selectedClasses: val })}
                        isMulti
                        otherValue={teacherData.otherClass}
                        onOtherChange={(val) => setTeacherData({ ...teacherData, otherClass: val })}
                        otherPlaceholder="Please specify other class"
                      />
                    </div>

                    {/* 2. Subject */}
                    <div className="form-group-full">
                      <label className="form-label">
                        Subject <span className="required-star">*</span>
                      </label>
                      <CustomFormDropdown
                        placeholder="Select Subjects (Multi-select)"
                        options={TEACHER_SUBJECT_OPTIONS}
                        selected={teacherData.selectedSubjects}
                        onChange={(val) => setTeacherData({ ...teacherData, selectedSubjects: val })}
                        isMulti
                        otherValue={teacherData.otherSubject}
                        onOtherChange={(val) => setTeacherData({ ...teacherData, otherSubject: val })}
                        otherPlaceholder="Please specify other subject"
                      />
                    </div>

                    {/* 3. Teaching Mode */}
                    <div>
                      <label className="form-label">Teaching Mode</label>
                      <CustomFormDropdown
                        placeholder="Select Teaching Modes"
                        options={TEACHING_MODE_OPTIONS}
                        selected={teacherData.selectedModes}
                        onChange={(val) => setTeacherData({ ...teacherData, selectedModes: val })}
                        isMulti
                        otherValue={teacherData.otherMode}
                        onOtherChange={(val) => setTeacherData({ ...teacherData, otherMode: val })}
                        otherPlaceholder="Please specify teaching mode"
                      />
                    </div>

                    {/* 4. Board */}
                    <div>
                      <label className="form-label">Board</label>
                      <CustomFormDropdown
                        placeholder="Select Board"
                        options={BOARD_OPTIONS}
                        selected={teacherData.board}
                        onChange={(val) =>
                          setTeacherData((prev) => ({
                            ...prev,
                            board: val,
                            ...(val.toLowerCase().includes("other") ? {} : { otherBoard: "" }),
                          }))
                        }
                        otherValue={teacherData.otherBoard}
                        onOtherChange={(val) => setTeacherData((prev) => ({ ...prev, otherBoard: val }))}
                        otherPlaceholder="Enter Board Name"
                      />
                    </div>

                    {/* 5. Service */}
                    <div>
                      <label className="form-label">Service Type</label>
                      <CustomFormDropdown
                        placeholder="Select Service"
                        options={SERVICE_OPTIONS}
                        selected={teacherData.service}
                        onChange={(val) => setTeacherData({ ...teacherData, service: val })}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: PROFILE & DOCUMENTS */}
              {currentStep === 3 && (
                <div>
                  <div className="form-section-header">
                    <h2 className="form-section-title">Profile & Documents Upload</h2>
                    <p className="form-section-desc">Upload your profile photo, government issued ID proof, and highest education certificate.</p>
                  </div>

                  <div className="upload-cards-grid">
                    {/* Card 1: Profile Photo */}
                    <div className="upload-card-box">
                      <div className="upload-icon-circle">
                        <UploadCloud size={24} />
                      </div>
                      <h3 className="upload-card-title">Profile Photo</h3>
                      <p className="upload-card-format">JPG format only</p>

                      <label className="btn-browse-file">
                        Select Photo
                        <input
                          type="file"
                          accept="image/jpeg,image/jpg,image/png"
                          hidden
                          onChange={(e) => handlePhotoUpload(e, "teacher")}
                        />
                      </label>

                      {profilePhotoPreview && (
                        <div className="file-preview-box">
                          <img src={profilePhotoPreview} alt="Profile preview" className="preview-thumb-img" />
                          <div className="preview-meta">
                            <span className="preview-file-name">{profilePhoto?.name || "profile.jpg"}</span>
                            <span className="preview-file-size">Ready for upload</span>
                          </div>
                          <button
                            type="button"
                            className="btn-remove-file"
                            onClick={() => {
                              setProfilePhoto(null);
                              setProfilePhotoPreview(null);
                            }}
                          >
                            ×
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Card 2: Government Issued ID Proof */}
                    <div className="upload-card-box">
                      <div className="upload-icon-circle">
                        <FileText size={24} />
                      </div>
                      <h3 className="upload-card-title">Aadhar Card ID Proof</h3>
                      <p className="upload-card-format">JPG format only</p>

                      <label className="btn-browse-file">
                        Select Govt. ID
                        <input
                          type="file"
                          accept="image/jpeg,image/jpg,image/png"
                          hidden
                          onChange={(e) => handlePhotoUpload(e, "govt")}
                        />
                      </label>

                      {govtIdPreview && (
                        <div className="file-preview-box">
                          <img src={govtIdPreview} alt="Govt ID preview" className="preview-thumb-img" />
                          <div className="preview-meta">
                            <span className="preview-file-name">{govtIdDoc?.name || "govt_id.jpg"}</span>
                            <span className="preview-file-size">Ready for upload</span>
                          </div>
                          <button
                            type="button"
                            className="btn-remove-file"
                            onClick={() => {
                              setGovtIdDoc(null);
                              setGovtIdPreview(null);
                            }}
                          >
                            ×
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Card 3: Highest Education Certificate */}
                    <div className="upload-card-box">
                      <div className="upload-icon-circle">
                        <GraduationCap size={24} />
                      </div>
                      <h3 className="upload-card-title">Highest Education Certificates</h3>
                      <p className="upload-card-format">PDF or JPG format</p>

                      <label className="btn-browse-file">
                        Select Certificate
                        <input
                          type="file"
                          accept="image/jpeg,image/jpg,image/png,application/pdf"
                          hidden
                          onChange={(e) => handlePhotoUpload(e, "education")}
                        />
                      </label>

                      {educationDocPreview && (
                        <div className="file-preview-box">
                          {educationDoc?.type === "application/pdf" ? (
                            <FileText size={32} style={{ color: "var(--theme, #de9443)" }} />
                          ) : (
                            <img src={educationDocPreview} alt="Certificate preview" className="preview-thumb-img" />
                          )}
                          <div className="preview-meta">
                            <span className="preview-file-name">{educationDoc?.name || "certificate.pdf"}</span>
                            <span className="preview-file-size">Ready for upload</span>
                          </div>
                          <button
                            type="button"
                            className="btn-remove-file"
                            onClick={() => {
                              setEducationDoc(null);
                              setEducationDocPreview(null);
                            }}
                          >
                            ×
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: REVIEW & FEE INFO */}
              {currentStep === 4 && (
                <div>
                  <div className="form-section-header">
                    <h2 className="form-section-title">Review & Submit</h2>
                    <p className="form-section-desc">Review fee guidelines and profile verification terms.</p>
                  </div>

                  {/* Fee Info Box with PAY button on the right */}
                  <div className="info-box-card info-box-fee-card">
                    <div className="info-box-fee-content">
                      <h4 className="info-box-title">
                        <Info size={18} /> Registration Fee
                      </h4>
                      <p className="info-box-highlight">₹1 for 1st registration.</p>
                      <p className="info-box-text">
                        From the 2nd year onwards, renewal fee will be updated by the Admin at the time of renewal.
                      </p>
                    </div>

                    <div className="info-box-fee-action">
                      <button
                        type="button"
                        className={`btn-fee-pay ${isFeePaid ? "paid" : ""}`}
                        onClick={handlePayFee}
                        title={isFeePaid ? "Fee Paid" : "Pay Registration Fee"}
                      >
                        {isFeePaid ? (
                          <>
                            <CheckCircle2 size={16} /> PAID
                          </>
                        ) : (
                          "PAY"
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Profile Review Box */}
                  <div className="review-info-card">
                    <h4 className="review-info-title">
                      <ShieldAlert size={18} style={{ color: "var(--theme, #de9443)" }} /> Profile Review Information
                    </h4>
                    <ul className="review-info-list">
                      <li>Profile details will be visible after review.</li>
                      <li>Changes to teacher details will be visible after Admin review.</li>
                      <li>Profile will be active for one year.</li>
                      <li>Profile needs to be renewed every year.</li>
                      <li>Renewal/charges may be updated by Admin.</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Stepper Form Navigation Buttons */}
              <div className="form-actions-bar">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    className="btn-form-back"
                    onClick={() => setCurrentStep(currentStep - 1)}
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < 4 ? (
                  <button
                    type="button"
                    className="btn-form-submit"
                    onClick={() => setCurrentStep(currentStep + 1)}
                  >
                    Save & Continue <ArrowRight size={16} />
                  </button>
                ) : (
                  <button type="submit" className="btn-form-submit">
                    Submit Registration <CheckCircle2 size={17} />
                  </button>
                )}
              </div>
            </form>
          </div>
        ) : (
          /* ==========================================
              3. STUDENT REGISTRATION FORM CARD
             ========================================== */
          <div className="registration-form-card">
            <div className="form-section-header">
              <h2 className="form-section-title">Student Registration</h2>
              <p className="form-section-desc">Create your Saraswatam student profile.</p>
            </div>

            <form onSubmit={handleSubmitRegistration}>
              <div className="form-grid-2">
                {/* 1. Profile ID Placeholder */}
                {/* <div>
                  <label className="form-label">Profile ID No.</label>
                  <input
                    type="text"
                    className="form-input-text read-only-field"
                    value="Will be automatically generated"
                    disabled
                    readOnly
                  />
                  <span className="form-helper-text">
                    Format: 2 WORD FIRST NAME + 2 WORD LAST NAME + 4 DIGIT 0–9 NUMBER
                  </span>
                </div> */}

                {/* 2. Student's Name */}
                <div>
                  <label className="form-label">
                    Student's Name <span className="required-star">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-input-text"
                    placeholder="Enter student's full name"
                    value={studentData.studentName}
                    onChange={(e) => setStudentData({ ...studentData, studentName: e.target.value })}
                    required
                  />
                </div>

                {/* 3. First Name */}
                {/* <div>
                  <label className="form-label">
                    First Name <span className="required-star">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-input-text"
                    placeholder="Enter first name"
                    value={studentData.firstName}
                    onChange={(e) => setStudentData({ ...studentData, firstName: e.target.value })}
                    required
                  />
                </div> */}

                {/* 4. Last Name */}
                <div>
                  <label className="form-label">
                    Father's Name <span className="required-star">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-input-text"
                    placeholder="Enter  Father's Name"
                    value={studentData.lastName}
                    onChange={(e) => setStudentData({ ...studentData, lastName: e.target.value })}
                    required
                  />
                </div>

                {/* 5. Class */}
                <div>
                  <label className="form-label">
                    Class <span className="required-star">*</span>
                  </label>
                  <CustomFormDropdown
                    placeholder="Select Class"
                    options={CLASS_OPTIONS}
                    selected={studentData.selectedClass}
                    onChange={(val) =>
                      setStudentData((prev) => ({
                        ...prev,
                        selectedClass: val,
                        ...(val.toLowerCase().includes("other") ? {} : { otherClass: "" }),
                      }))
                    }
                    otherValue={studentData.otherClass}
                    onOtherChange={(val) => setStudentData((prev) => ({ ...prev, otherClass: val }))}
                    otherPlaceholder="Please specify class"
                  />
                </div>

                {/* 6. Gender */}
                <div>
                  <label className="form-label">
                    Gender <span className="required-star">*</span>
                  </label>
                  <CustomFormDropdown
                    placeholder="Select Gender"
                    options={GENDER_OPTIONS}
                    selected={studentData.gender}
                    onChange={(val) =>
                      setStudentData((prev) => ({
                        ...prev,
                        gender: val,
                        ...(val.toLowerCase().includes("other") ? {} : { otherGender: "" }),
                      }))
                    }
                    otherValue={studentData.otherGender}
                    onOtherChange={(val) => setStudentData((prev) => ({ ...prev, otherGender: val }))}
                    otherPlaceholder="Please specify gender"
                  />
                </div>

                {/* 7. Date of Birth */}
                <div>
                  <label className="form-label">
                    Date of Birth <span className="required-star">*</span>
                  </label>
                  <input
                    type="date"
                    className="form-input-text"
                    value={studentData.dob}
                    max={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setStudentData({ ...studentData, dob: e.target.value })}
                    required
                  />
                </div>

                {/* 7. Mobile Number */}
                <div>
                  <label className="form-label">
                    Mobile Number <span className="required-star">*</span>
                  </label>
                  <input
                    type="tel"
                    className="form-input-text"
                    placeholder="Enter mobile number"
                    value={studentData.mobileNumber}
                    onChange={(e) => setStudentData({ ...studentData, mobileNumber: e.target.value })}
                    required
                  />
                </div>

                {/* 8. Email */}
                <div>
                  <label className="form-label">
                    Email ID <span className="required-star">*</span>
                  </label>
                  <input
                    type="email"
                    className="form-input-text"
                    placeholder="Enter email address"
                    value={studentData.email}
                    onChange={(e) => setStudentData({ ...studentData, email: e.target.value })}
                    required
                  />
                </div>

                {/* 9. Country */}
                <div>
                  <label className="form-label">Country</label>
                  <CustomFormDropdown
                    placeholder="Select Country"
                    options={COUNTRY_OPTIONS}
                    selected={studentData.country}
                    onChange={(val) =>
                      setStudentData((prev) => ({
                        ...prev,
                        country: val,
                        ...(val.toLowerCase().includes("other") ? {} : { otherCountry: "" }),
                      }))
                    }
                    otherValue={studentData.otherCountry}
                    onOtherChange={(val) => setStudentData((prev) => ({ ...prev, otherCountry: val }))}
                    otherPlaceholder="Enter Country Name"
                  />
                </div>

                {/* 10. State */}
                <div>
                  <label className="form-label">State</label>
                  <CustomFormDropdown
                    placeholder="Select State"
                    options={STATE_OPTIONS}
                    selected={studentData.state}
                    onChange={(val) =>
                      setStudentData((prev) => ({
                        ...prev,
                        state: val,
                        ...(val.toLowerCase().includes("other") ? {} : { otherState: "" }),
                      }))
                    }
                    otherValue={studentData.otherState}
                    onOtherChange={(val) => setStudentData((prev) => ({ ...prev, otherState: val }))}
                    otherPlaceholder="Enter State Name"
                  />
                </div>

                {/* 11. City */}
                <div>
                  <label className="form-label">City</label>
                  <CustomFormDropdown
                    placeholder="Select City"
                    options={CITY_OPTIONS}
                    selected={studentData.city}
                    onChange={(val) =>
                      setStudentData((prev) => ({
                        ...prev,
                        city: val,
                        ...(val.toLowerCase().includes("other") ? {} : { otherCity: "" }),
                      }))
                    }
                    otherValue={studentData.otherCity}
                    onOtherChange={(val) => setStudentData((prev) => ({ ...prev, otherCity: val }))}
                    otherPlaceholder="Enter City Name"
                  />
                </div>

                {/* 12. PIN Code */}
                <div>
                  <label className="form-label">
                    PIN Code <span className="form-label-optional">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    className="form-input-text"
                    placeholder="Enter PIN Code"
                    value={studentData.pincode}
                    onChange={(e) => setStudentData({ ...studentData, pincode: e.target.value.replace(/\D/g, "") })}
                  />
                </div>

                {/* 13. Profile Photo */}
                <div className="form-group-full">
                  <label className="form-label">Profile Photo</label>
                  <div className="upload-card-box" style={{ maxWidth: "480px", margin: "0 auto" }}>
                    <div className="upload-icon-circle">
                      <UploadCloud size={24} />
                    </div>
                    <h3 className="upload-card-title">Upload Profile Photo</h3>
                    <p className="upload-card-format">JPG format only</p>

                    <label className="btn-browse-file">
                      Select Photo
                      <input
                        type="file"
                        accept="image/jpeg,image/jpg,image/png"
                        hidden
                        onChange={(e) => handlePhotoUpload(e, "student")}
                      />
                    </label>

                    {studentPhotoPreview && (
                      <div className="file-preview-box">
                        <img src={studentPhotoPreview} alt="Student preview" className="preview-thumb-img" />
                        <div className="preview-meta">
                          <span className="preview-file-name">{studentPhoto?.name || "student_photo.jpg"}</span>
                          <span className="preview-file-size">Ready for upload</span>
                        </div>
                        <button
                          type="button"
                          className="btn-remove-file"
                          onClick={() => {
                            setStudentPhoto(null);
                            setStudentPhotoPreview(null);
                          }}
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Student Registration Fee Info Box with PAY button */}
              <div className="info-box-card info-box-fee-card" style={{ marginTop: "24px" }}>
                <div className="info-box-fee-content">
                  <h4 className="info-box-title">
                    <Info size={18} /> Registration Fee
                  </h4>
                  <p className="info-box-highlight">₹1 for 1st registration.</p>
                  <p className="info-box-text">
                    From the 2nd year onwards, renewal fee will be updated by the Admin at the time of renewal.
                  </p>
                </div>

                <div className="info-box-fee-action">
                  <button
                    type="button"
                    className={`btn-fee-pay ${isStudentFeePaid ? "paid" : ""}`}
                    onClick={handlePayStudentFee}
                    title={isStudentFeePaid ? "Fee Paid" : "Pay Registration Fee"}
                  >
                    {isStudentFeePaid ? (
                      <>
                        <CheckCircle2 size={16} /> PAID
                      </>
                    ) : (
                      "PAY"
                    )}
                  </button>
                </div>
              </div>

              {/* Student Yearly Update Information Box */}
              <div className="info-box-card" style={{ marginTop: "16px" }}>
                <h4 className="info-box-title">
                  <Info size={18} /> Student Profile Update
                </h4>
                <p className="info-box-text">Every year the student will update their class data.</p>
              </div>

              <div className="form-actions-bar">
                <div />
                <button type="submit" className="btn-form-submit">
                  Submit Student Registration <CheckCircle2 size={17} />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* End of Registration Forms */}
      </div>
    </div>
  );
}

