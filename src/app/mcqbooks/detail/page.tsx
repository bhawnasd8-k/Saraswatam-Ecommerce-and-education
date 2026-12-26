"use client";

import Breadcrumb from "@/app/components/common/Breadcrumb";
import "../mcq.css";
import TestDetailPage from "../components/TestDetailPage";

export default function TestDetailRoute() {
  return (
    <div className="mcq-platform-wrapper">
      <Breadcrumb
        title="Test Details"
        items={[
          { label: "MCQ Test Series", href: "/mcqbooks" },
          { label: "Test Details" },
        ]}
      />
      <main className="py-2">
        <TestDetailPage />
      </main>
    </div>
  );
}
