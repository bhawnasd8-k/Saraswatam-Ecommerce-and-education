"use client";

import React, { useState, useEffect } from "react";
import { FileText, Eye, Share2, Heart, Check } from "lucide-react";
import { PDFItemData } from "./downloadsData";

interface PDFItemProps {
  pdf: PDFItemData;
}

export default function PDFItem({ pdf }: PDFItemProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("saraswatam_downloads_wishlist");
      if (saved) {
        const ids = JSON.parse(saved);
        if (Array.isArray(ids) && ids.includes(pdf.id)) {
          setIsWishlisted(true);
        }
      }
    } catch {
      // Ignore
    }
  }, [pdf.id]);

  const handleToggleWishlist = () => {
    try {
      const saved = localStorage.getItem("saraswatam_downloads_wishlist");
      let ids: string[] = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(ids)) ids = [];
      const exists = ids.includes(pdf.id);
      const updated = exists ? ids.filter((id) => id !== pdf.id) : [...ids, pdf.id];
      localStorage.setItem("saraswatam_downloads_wishlist", JSON.stringify(updated));
      setIsWishlisted(!exists);
    } catch {
      setIsWishlisted(!isWishlisted);
    }
  };

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined"
      ? `${window.location.origin}/download`
      : "";

    if (typeof window !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: pdf.title,
          url: shareUrl || pdf.fileUrl || window.location.href,
        });
        return;
      } catch {
        // Share cancelled or non-critical error
      }
    } else if (typeof window !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareUrl || pdf.fileUrl || window.location.href);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      } catch {
        // Ignore
      }
    }
  };

  return (
    <div className="pdf-item-row">
      <div className="pdf-left-details">
        <div className="pdf-icon-badge">
          <FileText size={22} />
        </div>
        <div className="pdf-info">
          <h4 className="pdf-title">{pdf.title}</h4>
          <span className="pdf-tag-badge">{pdf.fileType}</span>
        </div>
      </div>

      <div className="pdf-right-actions">
        <a
          href={pdf.fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="download-btn"
          title={`View ${pdf.title}`}
        >
          <Eye size={15} /> View
        </a>
        <button
          type="button"
          className={`wishlist-icon-btn ${isWishlisted ? "active" : ""}`}
          onClick={handleToggleWishlist}
          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          aria-label={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart size={16} className={`wishlist-icon ${isWishlisted ? "filled" : ""}`} />
        </button>
        <button
          type="button"
          className={`share-icon-btn ${isCopied ? "copied" : ""}`}
          onClick={handleShare}
          title={isCopied ? "Link Copied!" : "Share"}
          aria-label="Share"
        >
          {isCopied ? <Check size={16} /> : <Share2 size={16} />}
        </button>
      </div>
    </div>
  );
}

