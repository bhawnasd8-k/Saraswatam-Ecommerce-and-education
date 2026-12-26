"use client";

import "../mcq.css";
import TestInstructionsPage from "../components/TestInstructionsPage";

export default function TestInstructionsRoute() {
  return (
    <div className="mcq-platform-wrapper">
      <main className="py-2">
        <TestInstructionsPage />
      </main>
    </div>
  );
}
