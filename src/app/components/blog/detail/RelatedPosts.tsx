"use client";

import React from "react";
import BlogCard from "../BlogCard";
import { BlogPost, INITIAL_BLOG_POSTS } from "../blogData";

interface RelatedPostsProps {
  currentPostId: number;
}

export default function RelatedPosts({ currentPostId }: RelatedPostsProps) {
  const related = INITIAL_BLOG_POSTS.filter(
    (post) => post.id !== currentPostId
  ).slice(0, 3);

  return (
    <section className="related-posts-section">
      <h2 className="related-heading">Related Articles</h2>
      <div className="blog-grid">
        {related.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
