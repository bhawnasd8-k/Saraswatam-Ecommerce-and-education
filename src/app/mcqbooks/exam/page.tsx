"use client";

import "../mcq.css";
import LiveExamInterface from "../components/LiveExamInterface";

export default function LiveExamRoute() {
  return (
    <div className="mcq-platform-wrapper">
      <main className="py-2">
        <LiveExamInterface />
      </main>
    </div>
  );
}
