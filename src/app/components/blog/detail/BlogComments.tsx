"use client";

import React, { useState } from "react";
import { MessageSquare, Send, User } from "lucide-react";

export default function BlogComments() {
  const [comments, setComments] = useState([
    {
      id: 1,
      name: "डॉ॰ रमेश चन्द्र",
      date: "14 Sep 2025",
      text: "कालिदास के पद्यकाव्यों का यह परिचय अत्यंत प्रामाणिक एवं ज्ञानवर्धक है। प्रो॰ उमाशंकर शर्मा ‘ऋषि’ जी का विश्लेषण बेजोड़ है।",
    },
    {
      id: 2,
      name: "सुनील शर्मा",
      date: "13 Sep 2025",
      text: "ऋतुसंहार और मेघदूत का यह विवरण संस्कृत विद्यार्थियों के लिए अत्यंत उपयोगी है। धन्यवाद सारस्वतम्!",
    },
  ]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [commentText, setCommentText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && commentText.trim()) {
      const newComment = {
        id: Date.now(),
        name,
        date: "Just now",
        text: commentText,
      };
      setComments([newComment, ...comments]);
      setName("");
      setEmail("");
      setCommentText("");
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  return (
    <section className="blog-comments-section">
      <h3 className="comments-heading">
        <MessageSquare size={20} /> Comments ({comments.length})
      </h3>

      {/* Comment List */}
      <div className="comments-list">
        {comments.map((c) => (
          <div key={c.id} className="comment-card">
            <div className="comment-avatar">
              <User size={18} />
            </div>
            <div className="comment-content">
              <div className="comment-header">
                <span className="comment-author">{c.name}</span>
                <span className="comment-date">{c.date}</span>
              </div>
              <p className="comment-body">{c.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Leave a Comment Form */}
      <div className="add-comment-wrapper">
        <h4 className="add-comment-title">Leave a Comment</h4>
        <p className="add-comment-sub">
          Your email address will not be published. Required fields are marked *
        </p>

        <form onSubmit={handleSubmit} className="comment-form">
          <div className="form-row">
            <div className="form-group">
              <input
                type="text"
                className="comment-input"
                placeholder="Your Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                className="comment-input"
                placeholder="Your Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <textarea
              className="comment-textarea"
              rows={4}
              placeholder="Write your comment here..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              required
            ></textarea>
          </div>

          <button type="submit" className="comment-submit-btn">
            {submitted ? "Comment Posted! ✓" : "Post Comment"}{" "}
            <Send size={15} />
          </button>
        </form>
      </div>
    </section>
  );
}
