"use client";

import React, { useRef, useState, useEffect } from "react";
import { User, Calendar, Phone, Map, Building2, MapPin, Printer, Download } from "lucide-react";
import "./teacherIdCard.css";

export interface TeacherIdCardData {
  profileId?: string;
  name?: string;
  dob?: string;
  mobile?: string;
  state?: string;
  town?: string;
  pincode?: string;
  photoUrl?: string;
}

interface TeacherIdCardProps {
  data?: TeacherIdCardData;
  showPrintAction?: boolean;
}

export default function TeacherIdCard({
  data = {},
  showPrintAction = true,
}: TeacherIdCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [loadedData, setLoadedData] = useState<TeacherIdCardData>(data);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("saraswatam_registered_teacher");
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
    profileId = "SWT2025-001234",
    name = "Rajesh Sharma",
    dob = "15/08/1986",
    mobile = "+91 98765 43210",
    state = "Uttar Pradesh",
    town = "Varanasi",
    pincode = "221001",
    photoUrl = "/img/teacher/01.png",
  } = merged;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="teacher-id-card-wrapper">
      {/* Portrait ID Card (3:4 ratio container) */}
      <div className="teacher-id-card" ref={cardRef} id="printable-teacher-id-card">
        {/* Header with curved bottom */}
        <div className="id-card-header">
          <div className="id-card-brand-logo-wrap">
            <img
              src="/img/logo/saraswatam-white-brand-header.png"
              alt="Saraswatam - श्रद्धावान् लभते ज्ञानम्"
              className="id-card-official-logo"
            />
          </div>

          {/* Curved header bottom wave */}
          <div className="id-card-header-curve">
            <svg
              viewBox="0 0 360 28"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 0C90 24 270 24 360 0V28H0V0Z"
                fill="#FFFDF8"
              />
            </svg>
          </div>
        </div>

        {/* Body Content */}
        <div className="id-card-body">
          {/* Card Title */}
          <h2 className="id-card-title">TEACHER PROFILE ID CARD</h2>

          {/* Passport Photo Frame */}
          <div className="id-card-photo-wrapper">
            <div className="id-card-photo-frame">
              <img
                src={photoUrl}
                alt={name}
                className="id-card-photo-img"
              />
            </div>
          </div>

          {/* Profile ID Badge */}
          <div className="id-card-profile-badge">
            <span className="badge-label">Profile ID:</span>
            <strong className="badge-value">{profileId}</strong>
          </div>

          {/* Teacher Details Table */}
          <div className="id-card-details-table">
            <div className="id-card-row">
              <div className="id-card-icon-col">
                <User size={15} />
              </div>
              <div className="id-card-label-col">Name:</div>
              <div className="id-card-value-col">{name}</div>
            </div>

            <div className="id-card-row">
              <div className="id-card-icon-col">
                <Calendar size={15} />
              </div>
              <div className="id-card-label-col">DOB:</div>
              <div className="id-card-value-col">{dob}</div>
            </div>

            <div className="id-card-row">
              <div className="id-card-icon-col">
                <Phone size={15} />
              </div>
              <div className="id-card-label-col">Mobile:</div>
              <div className="id-card-value-col">{mobile}</div>
            </div>

            <div className="id-card-row">
              <div className="id-card-icon-col">
                <Map size={15} />
              </div>
              <div className="id-card-label-col">State:</div>
              <div className="id-card-value-col">{state}</div>
            </div>

            <div className="id-card-row">
              <div className="id-card-icon-col">
                <Building2 size={15} />
              </div>
              <div className="id-card-label-col">Town:</div>
              <div className="id-card-value-col">{town}</div>
            </div>

            <div className="id-card-row">
              <div className="id-card-icon-col">
                <MapPin size={15} />
              </div>
              <div className="id-card-label-col">PIN Code:</div>
              <div className="id-card-value-col">{pincode}</div>
            </div>
          </div>
        </div>

        {/* Decorative Bottom Waves */}
        <div className="id-card-footer-waves" aria-hidden="true">
          <svg
            viewBox="0 0 360 55"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 24C80 4 190 40 360 12V55H0V24Z"
              fill="#F4D3A1"
              fillOpacity="0.45"
            />
            <path
              d="M0 32C110 12 240 45 360 22V55H0V32Z"
              fill="#DE9443"
            />
          </svg>
        </div>
      </div>

      {/* Action Bar (Placed Below Card) */}
      {showPrintAction && (
        <div className="teacher-id-actions no-print">
          <button
            type="button"
            className="btn-print-id-card"
            onClick={handlePrint}
            title="Print or Save as PDF"
          >
            <Printer size={16} />
            <span>Print ID Card</span>
          </button>
        </div>
      )}
    </div>
  );
}
