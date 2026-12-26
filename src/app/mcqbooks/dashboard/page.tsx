"use client";

import Breadcrumb from "@/app/components/common/Breadcrumb";
import "../mcq.css";
import StudentDashboard from "../components/StudentDashboard";

export default function StudentDashboardRoute() {
  return (
    <div className="mcq-platform-wrapper">
      <Breadcrumb
        title="Student Test Dashboard"
        items={[
          { label: "MCQ Test Series", href: "/mcqbooks" },
          { label: "Dashboard" },
        ]}
      />
      <main className="py-2">
        <StudentDashboard />
      </main>
    </div>
  );
}
