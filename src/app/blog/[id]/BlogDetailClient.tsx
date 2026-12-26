"use client";

import React from "react";
import BlogDetailHeader from "@/app/components/blog/detail/BlogDetailHeader";
import BlogDetailBody from "@/app/components/blog/detail/BlogDetailBody";
import BlogAuthorBox from "@/app/components/blog/detail/BlogAuthorBox";
import BlogComments from "@/app/components/blog/detail/BlogComments";
import RelatedPosts from "@/app/components/blog/detail/RelatedPosts";
import NewsletterCTA from "@/app/components/blog/NewsletterCTA";
import { BlogPost } from "@/app/components/blog/blogData";
import "@/app/components/blog/blog.css";

interface BlogDetailClientProps {
  post: BlogPost;
}

export default function BlogDetailClient({ post }: BlogDetailClientProps) {
  return (
    <main className="saraswatam-blog-wrapper">
      <div className="blog-container">
        {/* Post Header */}
        <BlogDetailHeader post={post} />

        {/* Post Body & Article Content */}
        <BlogDetailBody post={post} />

        {/* Author Info Card */}
        <BlogAuthorBox post={post} />

        {/* Reader Comments Section */}
        <BlogComments />

        {/* Related Articles Grid */}
        <RelatedPosts currentPostId={post.id} />

        {/* Newsletter CTA */}
        <NewsletterCTA />
      </div>
    </main>
  );
}
