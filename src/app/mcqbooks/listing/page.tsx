"use client";

import Breadcrumb from "@/app/components/common/Breadcrumb";
import "../mcq.css";
import TestListingPage from "../components/TestListingPage";

export default function TestListingRoute() {
  return (
    <div className="mcq-platform-wrapper">
      <Breadcrumb
        title="Test Packages"
        items={[
          { label: "MCQ Test Series", href: "/mcqbooks" },
          { label: "Test Packages" },
        ]}
      />
      <main className="py-2">
        <TestListingPage />
      </main>
    </div>
  );
}
