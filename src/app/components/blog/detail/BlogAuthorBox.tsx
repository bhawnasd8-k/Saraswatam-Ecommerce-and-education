"use client";

import React from "react";
import { User, Award, BookOpen } from "lucide-react";
import { BlogPost } from "../blogData";

interface BlogAuthorBoxProps {
  post: BlogPost;
}

export default function BlogAuthorBox({ post }: BlogAuthorBoxProps) {
  const author = post.author || {
    name: "Saraswatam Academic Team",
    role: "Education & Literature Experts",
    source: "Saraswatam Publication",
  };

  return (
    <div className="blog-author-box">
      <div className="author-box-avatar">
        <User size={32} />
      </div>

      <div className="author-box-content">
        <div className="author-box-header">
          <h4 className="author-box-name">{author.name}</h4>
          <span className="author-box-badge">
            <Award size={13} /> {author.role}
          </span>
        </div>

        <p className="author-box-source">
          <BookOpen size={14} className="inline-icon" /> {author.source}
        </p>

        <p className="author-box-bio">
          सारस्वतम् पब्लिकेशन द्वारा प्रकाशित एवं संरक्षित साहित्यिक रचनाएँ, जो
          संस्कृत साहित्य एवं भारतीय ज्ञान परम्परा को समृद्ध करती हैं।
        </p>
      </div>
    </div>
  );
}
