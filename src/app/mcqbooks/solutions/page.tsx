"use client";

import Breadcrumb from "@/app/components/common/Breadcrumb";
import "../mcq.css";
import AnswerSolutionPage from "../components/AnswerSolutionPage";

export default function AnswerSolutionsRoute() {
  return (
    <div className="mcq-platform-wrapper">
      <Breadcrumb
        title="Answer Solutions & Explanations"
        items={[
          { label: "MCQ Test Series", href: "/mcqbooks" },
          { label: "Solutions" },
        ]}
      />
      <main className="py-2">
        <AnswerSolutionPage />
      </main>
    </div>
  );
}
