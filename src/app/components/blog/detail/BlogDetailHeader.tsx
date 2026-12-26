"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Calendar, Clock, User, Share2, Check, ExternalLink } from "lucide-react";
import { BlogPost } from "../blogData";

interface BlogDetailHeaderProps {
  post: BlogPost;
}

export default function BlogDetailHeader({ post }: BlogDetailHeaderProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const shareOnWhatsApp = () => {
    if (typeof window !== "undefined") {
      const url = encodeURIComponent(window.location.href);
      const text = encodeURIComponent(`Check out this article: ${post.title}`);
      window.open(`https://api.whatsapp.com/send?text=${text}%20${url}`, "_blank");
    }
  };

  const shareOnFacebook = () => {
    if (typeof window !== "undefined") {
      const url = encodeURIComponent(window.location.href);
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
    }
  };

  return (
    <header className="blog-detail-header">
      {/* Breadcrumb */}
      <nav className="blog-breadcrumb" aria-label="Breadcrumb">
        <ol className="breadcrumb-list">
          <li>
            <Link href="/" className="breadcrumb-link">
              Home
            </Link>
          </li>
          <li className="breadcrumb-separator">
            <ChevronRight size={14} />
          </li>
          <li>
            <Link href="/blog" className="breadcrumb-link">
              Blog
            </Link>
          </li>
          <li className="breadcrumb-separator">
            <ChevronRight size={14} />
          </li>
          <li className="breadcrumb-active" aria-current="page">
            {post.title}
          </li>
        </ol>
      </nav>

      <div className="detail-header-content">
        <span className="card-badge badge-amber">{post.category}</span>

        <h1 className="detail-article-title">{post.title}</h1>

        {post.subtitle && <p className="detail-article-subtitle">{post.subtitle}</p>}

        <div className="detail-author-bar">
          <div className="author-info">
            <div className="author-avatar">
              <User size={20} />
            </div>
            <div className="author-details">
              <span className="author-name">
                {post.author?.name || "Saraswatam Academic Team"}
              </span>
              <span className="author-role">
                {post.author?.role || "Editorial Staff"}
              </span>
            </div>
          </div>

          <div className="detail-meta-list">
            <div className="meta-item">
              <Calendar className="meta-icon" size={15} />
              <span>{post.date}</span>
            </div>
            <div className="meta-item">
              <Clock className="meta-icon" size={15} />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Social Share Bar */}
          <div className="social-share-buttons">
            <span className="share-label">Share:</span>
            <button
              type="button"
              className="share-btn whatsapp-share"
              onClick={shareOnWhatsApp}
              title="Share on WhatsApp"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="share-icon-symbol">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c-.001 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span>WhatsApp</span>
            </button>
            <button
              type="button"
              className="share-btn facebook-share"
              onClick={shareOnFacebook}
              title="Share on Facebook"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="share-icon-symbol">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Facebook</span>
            </button>
            <button
              type="button"
              className="share-btn copy-share"
              onClick={handleCopyLink}
              title="Copy Link"
            >
              {copied ? <Check size={15} /> : <Share2 size={15} />}
              <span>{copied ? "Copied!" : "Copy Link"}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
