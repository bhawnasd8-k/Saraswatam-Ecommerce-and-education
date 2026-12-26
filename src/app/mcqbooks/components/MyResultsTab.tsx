"use client";

import React from "react";
import { useRouter } from "next/navigation";

interface MyResultsTabProps {
  onNavigate?: (view: string) => void;
}

export default function MyResultsTab({ onNavigate }: MyResultsTabProps) {
  const router = useRouter();

  const handleNav = (target: string) => {
    if (onNavigate) {
      onNavigate(target);
    } else {
      router.push(`/mcqbooks/${target}`);
    }
  };
  const resultsData = [
    {
      id: 1,
      name: "Sanskrit Mock Test – 01",
      score: "85 / 100",
      percentage: "85%",
      rank: "#24",
      date: "20 Apr 2026",
    },
    {
      id: 2,
      name: "CTET Paper 1 Mock Test",
      score: "108 / 150",
      percentage: "72%",
      rank: "#156",
      date: "18 Apr 2026",
    },
    {
      id: 3,
      name: "English Grammar Test",
      score: "45 / 50",
      percentage: "90%",
      rank: "#12",
      date: "15 Apr 2026",
    },
    {
      id: 4,
      name: "UPSC Prelims Mock Test",
      score: "136 / 200",
      percentage: "68%",
      rank: "#245",
      date: "10 Apr 2026",
    },
  ];

  return (
    <div className="saras-card p-4">
      <h4 className="fw-bold fs-5 mb-3">My Results History</h4>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead className="table-light">
            <tr>
              <th>Test Name</th>
              <th>Score</th>
              <th>Percentage</th>
              <th>Rank</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {resultsData.map((res) => (
              <tr key={res.id}>
                <td className="fw-semibold">{res.name}</td>
                <td>{res.score}</td>
                <td className="fw-bold text-success">{res.percentage}</td>
                <td className="fw-semibold text-primary">{res.rank}</td>
                <td className="text-muted small">{res.date}</td>
                <td>
                  <button
                    className="saras-btn-outline btn-sm py-1 px-3"
                    onClick={() => handleNav("result")}
                  >
                    View Result
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
