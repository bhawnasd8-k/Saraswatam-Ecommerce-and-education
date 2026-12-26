"use client";

import React, { useRef, useState, useEffect } from "react";
import { User, Users, Calendar, Phone, Map, Globe, MapPin, Printer } from "lucide-react";
import "./studentIdCard.css";

export interface StudentIdCardData {
  profileId?: string;
  name?: string;
  fatherName?: string;
  dob?: string;
  mobile?: string;
  state?: string;
  town?: string;
  pincode?: string;
  photoUrl?: string;
}

interface StudentIdCardProps {
  data?: StudentIdCardData;
  showPrintAction?: boolean;
}

export default function StudentIdCard({
  data = {},
  showPrintAction = true,
}: StudentIdCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [loadedData, setLoadedData] = useState<StudentIdCardData>(data);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("saraswatam_registered_student");
      if (stored) {
        const parsed = JSON.parse(stored);
        setLoadedData((prev) => ({ ...parsed, ...data }));
      }
    } catch {
      // ignore
    }
  }, [data]);

  const merged = { ...loadedData, ...data };

  const {
    profileId = "SWS2025-001234",
    name = "Aarav Sharma",
    fatherName = "Rajesh Sharma",
    dob = "12/04/2008",
    mobile = "+91 98765 43210",
    state = "Uttar Pradesh",
    town = "Varanasi",
    pincode = "221001",
    photoUrl = "/img/saraswatam/student-portrait.jpg",
  } = merged;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="student-id-card-wrapper">

      {/* 3:4 Vertical Portrait ID Card */}
      <div className="student-id-card" ref={cardRef} id="printable-student-id-card">
        {/* Saffron-Orange Curved Header */}
        <div className="student-card-header">
          <div className="student-card-brand-logo-wrap">
            <img
              src="/img/logo/saraswatam-white-brand-header.png"
              alt="Saraswatam - श्रद्धावान् लभते ज्ञानम्"
              className="student-card-official-logo"
            />
          </div>

          {/* Double Layer Curved Header Edge (Ivory + White) */}
          <div className="student-card-header-curves" aria-hidden="true">
            <svg
              viewBox="0 0 360 32"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 0C100 28 260 28 360 0V32H0V0Z"
                fill="#FDF3E3"
                fillOpacity="0.75"
              />
              <path
                d="M0 6C110 32 250 32 360 6V32H0V6Z"
                fill="#FFFDF8"
              />
            </svg>
          </div>
        </div>

        {/* Card Body */}
        <div className="student-card-body">
          {/* Section Heading with Side Accent Lines */}
          <div className="student-card-title-wrap">
            <span className="accent-line"></span>
            <h2 className="student-card-title">STUDENT PROFILE ID CARD</h2>
            <span className="accent-line"></span>
          </div>

          {/* Student Passport Photo Frame */}
          <div className="student-photo-wrapper">
            <div className="student-photo-frame">
              {/* If full mockup is used, we center student portrait or render avatar */}
              <img
                src={photoUrl}
                alt={name}
                className="student-photo-img"
              />
            </div>
          </div>

          {/* Profile ID Pill Badge */}
          <div className="student-profile-badge">
            <span className="badge-title">Profile ID</span>
            <strong className="badge-id">{profileId}</strong>
          </div>

          {/* Student Details Rows */}
          <div className="student-details-table">
            <div className="student-row">
              <div className="student-icon">
                <User size={15} />
              </div>
              <div className="student-label">Name:</div>
              <div className="student-val">{name}</div>
            </div>

            <div className="student-row">
              <div className="student-icon">
                <Users size={15} />
              </div>
              <div className="student-label">Father Name:</div>
              <div className="student-val">{fatherName}</div>
            </div>

            <div className="student-row">
              <div className="student-icon">
                <Calendar size={15} />
              </div>
              <div className="student-label">DOB:</div>
              <div className="student-val">{dob}</div>
            </div>

            <div className="student-row">
              <div className="student-icon">
                <Phone size={15} />
              </div>
              <div className="student-label">Mobile:</div>
              <div className="student-val">{mobile}</div>
            </div>

            <div className="student-row">
              <div className="student-icon">
                <Map size={15} />
              </div>
              <div className="student-label">State:</div>
              <div className="student-val">{state}</div>
            </div>

            <div className="student-row">
              <div className="student-icon">
                <Globe size={15} />
              </div>
              <div className="student-label">Town:</div>
              <div className="student-val">{town}</div>
            </div>

            <div className="student-row">
              <div className="student-icon">
                <MapPin size={15} />
              </div>
              <div className="student-label">PIN Code:</div>
              <div className="student-val">{pincode}</div>
            </div>
          </div>



          {/* Bottom Lotus Emblem Divider */}
          <div className="student-card-lotus-divider" aria-hidden="true">
            <span className="lotus-line"></span>
            <svg
              className="lotus-svg"
              width="24"
              height="18"
              viewBox="0 0 32 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16 2C17 6 19.5 11 23 14C19.5 15.5 17 18 16 22C15 18 12.5 15.5 9 14C12.5 11 15 6 16 2Z"
                fill="#DE9443"
              />
              <path
                d="M16 8C19 10.5 25 13 29 11C27 14.5 24 17 19 18C17 15 16 11 16 8Z"
                fill="#DE9443"
                fillOpacity="0.75"
              />
              <path
                d="M16 8C13 10.5 7 13 3 11C5 14.5 8 17 13 18C15 15 16 11 16 8Z"
                fill="#DE9443"
                fillOpacity="0.75"
              />
            </svg>
            <span className="lotus-line"></span>
          </div>
        </div>

        {/* Soft Decorative Footer Waves */}
        <div className="student-card-footer-waves" aria-hidden="true">
          <svg
            viewBox="0 0 360 48"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 20C90 0 210 38 360 8V48H0V20Z"
              fill="#F6DFC0"
              fillOpacity="0.5"
            />
            <path
              d="M0 28C110 8 250 40 360 16V48H0V28Z"
              fill="#DE9443"
            />
          </svg>
        </div>
      </div>

      {/* Print Action Bar */}
      {showPrintAction && (
        <div className="student-id-actions no-print">
          <button
            type="button"
            className="btn-print-student-card"
            onClick={handlePrint}
            title="Print or Save as PDF"
          >
            <Printer size={16} />
            <span>Print Student ID Card</span>
          </button>
        </div>
      )}

    </div>
  );
}

