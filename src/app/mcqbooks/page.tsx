"use client";

import Breadcrumb from "@/app/components/common/Breadcrumb";
import "./mcq.css";
import McqHomePage from "./components/McqHomePage";

export default function MCQHomePage() {
  return (
    <div className="mcq-platform-wrapper">
      <Breadcrumb title="MCQ Test Series" items={[{ label: "MCQ Test Series" }]} />
      <main className="py-2">
        <McqHomePage />
      </main>
    </div>
  );
}