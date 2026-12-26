"use client";

import React, { useState, useMemo } from "react";
import DownloadsHero from "@/app/components/downloads/DownloadsHero";
import QuickCategories from "@/app/components/downloads/QuickCategories";
import LatestDownloads from "@/app/components/downloads/LatestDownloads";
import PDFSearch from "@/app/components/downloads/PDFSearch";
import CategoryAccordion from "@/app/components/downloads/CategoryAccordion";
import EmptyState from "@/app/components/downloads/EmptyState";
import NewsletterCTA from "@/app/components/blog/NewsletterCTA";
import { INITIAL_DOWNLOADS_DATA } from "@/app/components/downloads/downloadsData";
import "@/app/components/downloads/downloads.css";

export default function DownloadsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuickCat, setSelectedQuickCat] = useState<string>("");

  // Filter categories and PDFs based on search query
  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) {
      return INITIAL_DOWNLOADS_DATA;
    }

    const query = searchQuery.toLowerCase().trim();

    return INITIAL_DOWNLOADS_DATA.map((cat) => {
      const matchingPdfs = cat.pdfs.filter(
        (pdf) =>
          pdf.title.toLowerCase().includes(query) ||
          pdf.category.toLowerCase().includes(query)
      );
      return {
        ...cat,
        pdfs: matchingPdfs,
      };
    }).filter((cat) => cat.pdfs.length > 0);
  }, [searchQuery]);

  const hasResults = filteredCategories.length > 0;
  const isSearching = searchQuery.trim().length > 0;

  const handleSelectQuickCategory = (catId: string) => {
    setSelectedQuickCat(catId);
    // Smooth scroll to search/accordion or latest downloads
    const element = document.getElementById("search-all-downloads");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="saraswatam-downloads-wrapper">
      <div className="downloads-container">
        {/* 1. Breadcrumb & 2. Downloads Hero Banner */}
        <DownloadsHero />

        {/* 3. Quick Category Cards Section */}
        <QuickCategories
          onSelectCategory={handleSelectQuickCategory}
          activeCategory={selectedQuickCat}
        />

        {/* 4. Latest Downloads Content Preview */}
        <LatestDownloads selectedCategoryFilter={selectedQuickCat} />

        {/* 6. Newsletter CTA */}
        <NewsletterCTA />
      </div>
    </main>
  );
}
