"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { BlogPost } from "./blogData";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const getBadgeClass = (color: string) => {
    switch (color) {
      case "orange":
        return "badge-orange";
      case "blue":
        return "badge-blue";
      case "purple":
        return "badge-purple";
      case "green":
        return "badge-green";
      case "pink":
        return "badge-pink";
      case "teal":
        return "badge-teal";
      case "amber":
        return "badge-amber";
      default:
        return "badge-orange";
    }
  };

  return (
    <article className="blog-card">
      <Link href={`/blog/${post.id}`} className="card-img-wrapper" aria-label={post.title}>
        <img
          src={post.imageUrl}
          alt={post.title}
          className="card-img"
          loading="lazy"
        />
      </Link>

      <div className="card-body p-4">
        <span className={`card-badge ${getBadgeClass(post.categoryColor)}`}>
          {post.category}
        </span>

        <h3 className="card-title" title={post.title}>
          <Link href={`/blog/${post.id}`}>{post.title}</Link>
        </h3>

        <p className="card-description">{post.description}</p>

        <div className="card-footer-meta">
          <div className="meta-item">
            <Calendar className="meta-icon" size={14} />
            <span>{post.date}</span>
          </div>
          <div className="meta-item">
            <Clock className="meta-icon" size={14} />
            <span>{post.readTime}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
