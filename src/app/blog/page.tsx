"use client";

import React, { useState } from "react";
import BlogHero from "@/app/components/blog/BlogHero";
import CategoryFilter from "@/app/components/blog/CategoryFilter";
import BlogGrid from "@/app/components/blog/BlogGrid";
import Pagination from "@/app/components/blog/Pagination";
import NewsletterCTA from "@/app/components/blog/NewsletterCTA";
import { INITIAL_BLOG_POSTS } from "@/app/components/blog/blogData";
import "@/app/components/blog/blog.css";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1); // Reset page on category change
  };

  return (
    <main className="saraswatam-blog-wrapper">
      <div className="blog-container">
        {/* 1. Breadcrumb & 2. Blog Hero */}
        <BlogHero />

        {/* 3. Category Filters */}
        <CategoryFilter
          activeCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
        />

        {/* 4. Latest Blog Posts Grid */}
        <BlogGrid
          posts={INITIAL_BLOG_POSTS}
          selectedCategory={selectedCategory}
        />

        {/* 5. Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={5}
          onPageChange={(page) => setCurrentPage(page)}
        />

        {/* 6. Newsletter CTA */}
        <NewsletterCTA />
      </div>
    </main>
  );
}
