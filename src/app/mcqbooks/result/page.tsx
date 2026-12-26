"use client";

import Breadcrumb from "@/app/components/common/Breadcrumb";
import "../mcq.css";
import ResultDashboard from "../components/ResultDashboard";

export default function ResultDashboardRoute() {
  return (
    <div className="mcq-platform-wrapper">
      <Breadcrumb
        title="Exam Result Analysis"
        items={[
          { label: "MCQ Test Series", href: "/mcqbooks" },
          { label: "Exam Result" },
        ]}
      />
      <main className="py-2">
        <ResultDashboard />
      </main>
    </div>
  );
}
