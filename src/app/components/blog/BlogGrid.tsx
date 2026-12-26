"use client";

import React, { useState, useMemo } from "react";
import BlogCard from "./BlogCard";
import { BlogPost } from "./blogData";

interface BlogGridProps {
  posts: BlogPost[];
  selectedCategory: string;
}

export default function BlogGrid({ posts, selectedCategory }: BlogGridProps) {
  const [sortOption, setSortOption] = useState<"latest" | "oldest">("latest");

  // Filter and sort blog posts dynamically
  const filteredAndSortedPosts = useMemo(() => {
    let result = [...posts];

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter(
        (post) =>
          post.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Sort order
    result.sort((a, b) => {
      const dateA = new Date(a.rawDate).getTime();
      const dateB = new Date(b.rawDate).getTime();
      return sortOption === "latest" ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [posts, selectedCategory, sortOption]);

  return (
    <section className="blog-posts-section">
      <div className="section-header-bar">
        <h2 className="section-main-heading">Latest Blog Posts</h2>

        <div className="sort-dropdown-container">
          <select
            className="sort-select"
            value={sortOption}
            onChange={(e) =>
              setSortOption(e.target.value as "latest" | "oldest")
            }
            aria-label="Sort blog posts"
          >
            <option value="latest">Latest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {filteredAndSortedPosts.length > 0 ? (
        <div className="blog-grid">
          {filteredAndSortedPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "48px 20px",
            color: "#64748B",
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid #F1F5F9",
          }}
        >
          <h3>No blog posts found for &quot;{selectedCategory}&quot;</h3>
          <p style={{ marginTop: "8px" }}>
            Try selecting a different category from above.
          </p>
        </div>
      )}
    </section>
  );
}
