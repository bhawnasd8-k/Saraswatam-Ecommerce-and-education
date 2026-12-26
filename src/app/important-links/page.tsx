import React from "react";
import ImportantLinksSection from "@/app/components/important-links/ImportantLinksSection";
import Breadcrumb from "@/app/components/common/Breadcrumb";

export const metadata = {
  title: "Important Links | Saraswatam",
  description:
    "Official educational portals, university grant commission, board examinations, and academic resources links.",
};

export default function ImportantLinksPage() {
  return (
    <main className="min-h-screen bg-white">
      <Breadcrumb title="Important Links" items={[{ label: "Important Links" }]} />
      <ImportantLinksSection />
    </main>
  );
}
