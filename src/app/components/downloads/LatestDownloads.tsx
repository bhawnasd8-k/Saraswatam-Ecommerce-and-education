"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Star, Eye, ShoppingCart, BookOpen, Heart, Share2, Check, Clock } from "lucide-react";
import { FEATURED_DOWNLOADS, FeaturedDownloadItem } from "./downloadsData";

interface LatestDownloadsProps {
  selectedCategoryFilter?: string;
}

export default function LatestDownloads({ selectedCategoryFilter }: LatestDownloadsProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [wishlistedIds, setWishlistedIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize wishlist from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("saraswatam_downloads_wishlist");
      if (saved) {
        setWishlistedIds(JSON.parse(saved));
      }
    } catch {
      // Ignore localStorage error
    }
  }, []);

  // Handle Wishlist Toggle
  const handleToggleWishlist = (id: string, title: string) => {
    setWishlistedIds((prev) => {
      const exists = prev.includes(id);
      const updated = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem("saraswatam_downloads_wishlist", JSON.stringify(updated));
      } catch {
        // Ignore localStorage error
      }
      setToastMessage(exists ? `Removed "${title}" from Wishlist` : `Added "${title}" to Wishlist!`);
      setTimeout(() => setToastMessage(null), 2500);
      return updated;
    });
  };

  // Handle Share
  const handleShare = async (item: FeaturedDownloadItem) => {
    const shareUrl = typeof window !== "undefined"
      ? `${window.location.origin}/download`
      : "";

    if (typeof window !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: item.title,
          text: `Check out ${item.title} on Saraswatam!`,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled share
      }
    }

    if (typeof window !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareUrl || window.location.href);
        setCopiedId(item.id);
        setToastMessage(`Link for "${item.title}" copied to clipboard!`);
        setTimeout(() => setCopiedId(null), 2000);
        setTimeout(() => setToastMessage(null), 2500);
      } catch {
        setToastMessage("Could not copy link to clipboard");
        setTimeout(() => setToastMessage(null), 2500);
      }
    }
  };

  const categoryTabs = [
    { id: "all", label: "All PDFs" },
    { id: "Spiritual Books", label: "Spiritual" },
    { id: "Devotional Books", label: "Devotional" },
    { id: "Educational Books", label: "Educational" },
    { id: "Exam Preparation", label: "Exam Prep" },
  ];

  // Filter items based on activeTab or prop selectedCategoryFilter
  const filteredItems = FEATURED_DOWNLOADS.filter((item: FeaturedDownloadItem) => {
    if (activeTab !== "all") {
      return item.category === activeTab;
    }
    return true;
  });

  return (
    <div id="latest-downloads" className="latest-downloads-section mb-5">
      {/* Section Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-end mb-4 gap-3">
        <div>
          <div className="d-flex align-items-center gap-2 mb-1">
            <span className="section-badge-dot"></span>
            <span className="section-kicker">FEATURED RESOURCES</span>
          </div>
          <h2 className="section-title-lg mb-1">
            Latest <span className="highlight-orange">DIGITAL BOOK</span>
          </h2>
          <p className="section-subtitle-sm mb-0">
            Browse our top-rated spiritual, devotional and educational DIGITAL BOOK PDFs
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="download-filter-tabs">
          {categoryTabs.map((tab) => (
            <button
              key={tab.id}
              className={`filter-tab-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* PDF Cards Grid */}
      <div className="download-cards-grid">
        {filteredItems.map((pdf: FeaturedDownloadItem) => {
          const discountText = pdf.discount || (pdf.originalPrice && pdf.price ? `${Math.round(((pdf.originalPrice - pdf.price) / pdf.originalPrice) * 100)}% OFF` : "POPULAR");
          const isFree = pdf.actionType === "read" || pdf.price === 0;
          const isWishlisted = wishlistedIds.includes(pdf.id);
          const isCopied = copiedId === pdf.id;

          return (
            <article className="download-ebook-card" key={pdf.id}>
              {/* Large rounded product image at the top */}
              <div className="download-cover-container">
                <img
                  src={pdf.image}
                  alt={pdf.title}
                  className="download-cover-img"
                  loading="lazy"
                />

                {/* Discount badge on the image */}
                {discountText && (
                  <span className="download-badge-pill">
                    {discountText}
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="download-card-body">
                {/* Category name */}
                <span className="download-ebook-category">
                  {pdf.category}
                </span>

                {/* Title & Wishlist / Share Icons */}
                <div className="download-ebook-title-row">
                  <h3 className="download-ebook-title" title={pdf.title}>
                    {pdf.title}
                  </h3>

                  <div className="download-card-quick-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className={`download-icon-btn wishlist-btn ${isWishlisted ? "active" : ""}`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleToggleWishlist(pdf.id, pdf.title);
                      }}
                      aria-label={isWishlisted ? `Remove ${pdf.title} from wishlist` : `Add ${pdf.title} to wishlist`}
                      title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                    >
                      <Heart
                        size={16}
                        className={`wishlist-icon ${isWishlisted ? "filled" : ""}`}
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      className={`download-icon-btn share-btn ${isCopied ? "copied" : ""}`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleShare(pdf);
                      }}
                      aria-label={`Share ${pdf.title}`}
                      title={isCopied ? "Link Copied!" : "Share"}
                    >
                      {isCopied ? (
                        <Check size={16} className="share-icon check-icon" aria-hidden="true" />
                      ) : (
                        <Share2 size={16} className="share-icon" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Author Name */}
                <p className="download-ebook-author">
                  Author: {pdf.author || "Saraswatam Experts"}
                </p>

                {/* 2-line Product Description */}
                <p className="download-ebook-desc" title={pdf.desc}>
                  {pdf.desc}
                </p>

                {/* Dashed Line Divider */}
                <div className="download-ebook-divider" aria-hidden="true" />

                {/* Price & Rating Row: aligned on the same row */}
                <div className="download-ebook-price-rating-row">
                  <div className="download-price-group">
                    {pdf.originalPrice && pdf.originalPrice > 0 ? (
                      <span className="original-price">₹{pdf.originalPrice}</span>
                    ) : (
                      <span className="original-price">₹299</span>
                    )}
                    {isFree ? (
                      <span className="sale-price free-price-text">FREE</span>
                    ) : (
                      <span className="sale-price">₹{pdf.price ?? 199}</span>
                    )}
                  </div>

                  <div className="download-rating-group">
                    <Star size={14} className="rating-star-icon" aria-hidden="true" />
                    <span className="rating-score">{pdf.rating || 4.8}</span>
                    <span className="reviews-count">({pdf.reviewsCount || 120} Reviews)</span>
                  </div>
                </div>

                {/* Validity Information Section */}
                <div className="download-validity-info">
                  <Clock size={12.5} className="validity-icon" aria-hidden="true" />
                  <span>{pdf.validity || "Valid for 1 year after purchase"}</span>
                </div>

                {/* Bottom Action Buttons: [ 👁 Read Preview ] [ 🛒 Buy ] */}
                <div className="download-ebook-actions">
                  <a
                    href={pdf.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-read-preview"
                    aria-label={`Read preview of ${pdf.title}`}
                  >
                    <Eye size={15} aria-hidden="true" />
                    <span>Read Preview</span>
                  </a>

                  {pdf.actionType === "purchase" ? (
                    <Link
                      href="/cart"
                      className="btn-buy-ebook"
                      aria-label={`Buy ${pdf.title}`}
                    >
                      <ShoppingCart size={15} aria-hidden="true" />
                      <span>Buy</span>
                    </Link>
                  ) : (
                    <a
                      href={pdf.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-buy-ebook"
                      aria-label={`Read ${pdf.title}`}
                    >
                      <BookOpen size={15} aria-hidden="true" />
                      <span>Buy</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="download-toast-notification" role="status" aria-live="polite">
          <span className="toast-dot" aria-hidden="true"></span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
