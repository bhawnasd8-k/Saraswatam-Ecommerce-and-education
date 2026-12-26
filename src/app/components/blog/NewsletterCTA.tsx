"use client";

import React, { useState } from "react";
import { Mail, BookOpen } from "lucide-react";
import "./blog.css";

export default function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <section className="newsletter-cta">
      <div className="newsletter-left">
        <div className="newsletter-icon-circle">
          <Mail size={24} />
        </div>

        <div className="newsletter-text">
          <h2 className="newsletter-title">
            Stay Updated with <br />
            Our Latest Blogs &amp; Offers
          </h2>
          <p className="newsletter-desc">
            Subscribe to our newsletter and get the latest articles, book
            recommendations and special discounts directly to your inbox.
          </p>
        </div>
      </div>

      <form className="newsletter-form" onSubmit={handleSubmit}>
        <input
          type="email"
          className="newsletter-input"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="newsletter-submit-btn">
          {subscribed ? "Subscribed! ✓" : "Subscribe"}
        </button>
      </form>

      <div className="newsletter-decoration" aria-hidden="true">
        <BookOpen size={160} />
      </div>
    </section>
  );
}
