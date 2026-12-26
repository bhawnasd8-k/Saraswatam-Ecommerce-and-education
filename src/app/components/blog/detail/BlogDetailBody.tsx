"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, ExternalLink, Quote, Sparkles } from "lucide-react";
import { BlogPost } from "../blogData";

interface BlogDetailBodyProps {
  post: BlogPost;
}

export default function BlogDetailBody({ post }: BlogDetailBodyProps) {
  return (
    <article className="blog-detail-body">
      {/* Featured Hero Image */}
      <div className="detail-featured-img-wrapper">
        <img
          src={post.imageUrl}
          alt={post.title}
          className="detail-featured-img"
        />
      </div>

      {/* Main Content Paragraphs & Sections */}
      <div className="detail-content-area">
        <p className="detail-lead-paragraph">{post.description}</p>

        {post.sections && post.sections.length > 0 ? (
          post.sections.map((section, idx) => (
            <div key={idx} className="content-section-block">
              <h2 className="section-block-heading">{section.heading}</h2>

              <div className="section-block-text">
                {section.content.split("\n\n").map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              {section.quote && (
                <div className="sanskrit-shloka-box">
                  <div className="quote-icon">
                    <Quote size={24} />
                  </div>
                  <pre className="shloka-text">{section.quote}</pre>
                  {section.quoteTranslation && (
                    <p className="shloka-translation">
                      {section.quoteTranslation}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="content-default-body">
            <h2>Overview</h2>
            <p>
              Literature and educational studies form the cornerstone of academic
              excellence. In this article, we explore the depth and foundational
              importance of classic works, study techniques, and academic
              insights.
            </p>
            <div className="sanskrit-shloka-box">
              <Quote size={24} />
              <pre className="shloka-text">
                विद्या ददाति विनयं विनयाद्याति पात्रताम्।
                पात्रत्वाद्धनमाप्नोति धनाद्धर्मं ततः सुखम्॥
              </pre>
            </div>
          </div>
        )}

        {/* Saraswatam Book CTA Box if bookLink available */}
        {post.author?.bookLink && (
          <div className="saraswatam-book-cta-box">
            <div className="book-cta-left">
              <div className="cta-icon-badge">
                <BookOpen size={28} />
              </div>
              <div className="cta-info">
                <h3>कुमारसम्भवम् (पञ्चमः सर्गः) - पुस्तक देखें</h3>
                <p>
                  व्याख्याकार: डॉ॰ कुन्दन कुमार | प्रकाशक: सारस्वतम् पब्लिकेशन
                </p>
              </div>
            </div>
            <a
              href={post.author.bookLink}
              target="_blank"
              rel="noopener noreferrer"
              className="buy-book-btn"
            >
              पुस्तक खरीदें <ExternalLink size={16} />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
