"use client";

import React from "react";
import { BLOG_CATEGORIES } from "./blogData";

interface CategoryFilterProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function CategoryFilter({
  activeCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="category-filter-wrapper">
      <div className="category-filter-list">
        {BLOG_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`category-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => onSelectCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
