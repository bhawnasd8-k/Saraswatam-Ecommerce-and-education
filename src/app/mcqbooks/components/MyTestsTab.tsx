"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface MyTestsTabProps {
  onNavigate?: (view: string) => void;
}

export default function MyTestsTab({ onNavigate }: MyTestsTabProps) {
  const router = useRouter();

  const handleNav = (target: string) => {
    if (onNavigate) {
      onNavigate(target);
    } else {
      router.push(`/mcqbooks/${target}`);
    }
  };
  const [filterTab, setFilterTab] = useState("All");

  const myTests = [
    {
      id: 1,
      name: "Sanskrit Mock Test – 01",
      questions: "100 Q",
      marks: "100 Marks",
      duration: "100 Min",
      attempts: "2 / 10 Used",
      validity: "Valid till 20 May 2026",
      status: "Continue",
    },
    {
      id: 2,
      name: "CTET Paper 1 Mock Test",
      questions: "150 Q",
      marks: "150 Marks",
      duration: "120 Min",
      attempts: "1 / 10 Used",
      validity: "Valid till 10 Jun 2026",
      status: "Continue",
    },
    {
      id: 3,
      name: "DSSSB TGT Sanskrit Mock Test",
      questions: "200 Q",
      marks: "200 Marks",
      duration: "180 Min",
      attempts: "0 / 10 Used",
      validity: "Valid till 15 Jan 2026",
      status: "Start Test",
    },
  ];

  const filterOptions = ["All", "Purchased", "Free", "In Progress", "Completed"];

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-4">
        {filterOptions.map((opt) => (
          <button
            key={opt}
            className={`btn btn-sm ${
              filterTab === opt
                ? "btn-warning text-white fw-bold"
                : "btn-outline-secondary"
            }`}
            style={{ backgroundColor: filterTab === opt ? "#DE9443" : "", borderColor: filterTab === opt ? "#DE9443" : "" }}
            onClick={() => setFilterTab(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="d-flex flex-column gap-3">
        {myTests.map((t) => (
          <div className="saras-card p-3" key={t.id}>
            <div className="row align-items-center g-3">
              <div className="col-md-8">
                <h5 className="fw-bold fs-6 mb-2">{t.name}</h5>
                <div className="d-flex flex-wrap gap-3 text-muted small">
                  <span>{t.questions}</span>
                  <span>|</span>
                  <span>{t.marks}</span>
                  <span>|</span>
                  <span>{t.duration}</span>
                </div>
                <div className="mt-2 text-secondary small">
                  <span className="fw-semibold text-dark">{t.attempts}</span> • {t.validity}
                </div>
              </div>

              <div className="col-md-4 text-md-end">
                <button
                  className="saras-btn-primary py-2 px-4"
                  onClick={() => handleNav("instructions")}
                >
                  {t.status}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
