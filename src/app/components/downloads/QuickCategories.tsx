"use client";

import React from "react";
import { QUICK_CATEGORIES, QuickCategory } from "./downloadsData";

interface QuickCategoriesProps {
  onSelectCategory?: (categoryId: string) => void;
  activeCategory?: string;
}

export default function QuickCategories({ onSelectCategory, activeCategory }: QuickCategoriesProps) {
  return (
    <div id="quick-categories" className="quick-categories-section mb-5">
      <div className="section-header-compact mb-3">
        <h3 className="section-title-md">Explore by Category</h3>
        <p className="section-subtitle-sm">Select a category to quickly filter books and PDF guides</p>
      </div>

      <div className="row g-3">
        {QUICK_CATEGORIES.map((cat: QuickCategory) => {
          const isActive = activeCategory === cat.id;
          return (
            <div className="col-lg-3 col-md-6 col-sm-6" key={cat.id}>
              <div
                className={`quick-category-card ${isActive ? "active" : ""}`}
                onClick={() => onSelectCategory && onSelectCategory(cat.id)}
              >
                <div className="quick-cat-icon-box">
                  <i className={cat.icon}></i>
                </div>
                <div className="quick-cat-content">
                  <h4 className="quick-cat-title">{cat.name}</h4>
                  <p className="quick-cat-desc">{cat.desc}</p>
                </div>
                <div className="quick-cat-arrow">
                  <i className="fa-solid fa-arrow-right"></i>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
