"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  BookOpen,
  Book,
  Sparkles,
  Scroll,
  HeartHandshake,
  Sun,
  Layers
} from "lucide-react";
import PDFItem from "./PDFItem";
import { PDFCategoryData } from "./downloadsData";

interface CategoryAccordionProps {
  categories: PDFCategoryData[];
  isSearching: boolean;
}

export default function CategoryAccordion({
  categories,
  isSearching,
}: CategoryAccordionProps) {
  // Geeta (id: 'geeta') open by default
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    geeta: true,
  });

  const toggleCategory = (id: string) => {
    setOpenCategories((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "BookOpen":
        return <BookOpen size={20} />;
      case "Book":
        return <Book size={20} />;
      case "Sparkles":
        return <Sparkles size={20} />;
      case "Scroll":
        return <Scroll size={20} />;
      case "HeartHandshake":
        return <HeartHandshake size={20} />;
      case "Sun":
        return <Sun size={20} />;
      default:
        return <Layers size={20} />;
    }
  };

  return (
    <div className="accordion-list">
      {categories.map((cat) => {
        // If user is searching, expand all categories that have matching PDFs
        const isOpen = isSearching ? true : !!openCategories[cat.id];

        return (
          <div
            key={cat.id}
            className={`category-accordion-card ${isOpen ? "expanded" : ""}`}
          >
            <button
              type="button"
              className="accordion-header-btn"
              onClick={() => toggleCategory(cat.id)}
              aria-expanded={isOpen}
            >
              <div className="category-left-info">
                <div className="category-icon-box">
                  {getCategoryIcon(cat.iconName)}
                </div>
                <h3 className="category-title">{cat.name}</h3>
              </div>

              <div className="category-right-info">
                <span className="pdf-count-badge">
                  {cat.pdfs.length} PDF{cat.pdfs.length !== 1 ? "s" : ""}
                </span>
                <ChevronDown
                  className={`chevron-icon ${isOpen ? "rotated" : ""}`}
                  size={20}
                />
              </div>
            </button>

            {isOpen && (
              <div className="accordion-content-panel">
                <div className="pdf-items-list">
                  {cat.pdfs.map((pdf) => (
                    <PDFItem key={pdf.id} pdf={pdf} />
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
