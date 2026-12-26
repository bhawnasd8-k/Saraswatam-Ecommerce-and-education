"use client";

import React from "react";
import { useRouter } from "next/navigation";

interface TestInstructionsPageProps {
  onNavigate?: (view: string) => void;
}

export default function TestInstructionsPage({ onNavigate }: TestInstructionsPageProps) {
  const router = useRouter();

  const handleNav = (target: string) => {
    if (onNavigate) {
      onNavigate(target);
    } else {
      router.push(`/mcqbooks/${target}`);
    }
  };
  return (
    <div className="container py-5" style={{ maxWidth: "680px" }}>
      <div className="saras-card text-center p-4 p-md-5">
        <div
          className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
          style={{ width: "70px", height: "70px", background: "#FBF4EA", color: "#DE9443" }}
        >
          <i className="fa-regular fa-clipboard fs-2"></i>
        </div>

        <h2 className="fw-bold mb-4 fs-3">Test Instructions</h2>

        <div className="table-responsive mb-4 text-start">
          <table className="table table-bordered align-middle">
            <tbody>
              <tr>
                <td className="fw-bold bg-light" style={{ width: "50%" }}>Total Questions</td>
                <td>100</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light">Total Marks</td>
                <td>100</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light">Time Limit</td>
                <td>100 Minutes</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light">Language</td>
                <td>Hindi / Sanskrit</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light">Attempt Limit</td>
                <td>10</td>
              </tr>
              <tr>
                <td className="fw-bold bg-light">Negative Marking</td>
                <td>No</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="text-start mb-4">
          <h5 className="fw-bold fs-6 mb-2">Important Instructions</h5>
          <ul className="small text-muted mb-0 ps-3">
            <li className="mb-1">Ensure a stable internet connection before starting the test.</li>
            <li className="mb-1">The timer will start as soon as you click on the &quot;Start Test&quot; button.</li>
            <li className="mb-1">Do not click back or refresh the page during the exam.</li>
            <li className="mb-1">You can review and modify your answers at any point before submitting.</li>
          </ul>
        </div>

        <div className="p-3 rounded-3 mb-4" style={{ background: "#FBF4EA", border: "1px solid #e8decf" }}>
          <h5 className="fw-bold m-0 fs-6" style={{ color: "#DE9443" }}>
            Do you want to start the TEST?
          </h5>
        </div>

        <div className="d-flex gap-3 justify-content-center">
          <button
            className="saras-btn-primary px-5 py-2 fs-6"
            onClick={() => handleNav("exam")}
          >
            Start Test
          </button>
          <button
            className="saras-btn-outline px-4 py-2 fs-6"
            onClick={() => handleNav("listing")}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
