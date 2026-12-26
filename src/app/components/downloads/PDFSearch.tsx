"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface PDFSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function PDFSearch({
  searchQuery,
  onSearchChange,
}: PDFSearchProps) {
  return (
    <div className="pdf-search-section">
      <div className="pdf-search-box">
        <Search size={20} className="search-icon-left" />
        <input
          type="text"
          className="pdf-search-input"
          placeholder="Search PDF by name..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
