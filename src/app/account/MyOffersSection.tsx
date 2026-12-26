"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Tag,
  Percent,
  Copy,
  Check,
  Calendar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import "./account.css";

export interface OfferItem {
  id: string;
  title: string;
  description: string;
  code: string;
  discountBadge: string;
  validTill: string;
  category: "all" | "books" | "digital" | "special";
  categoryLabel: string;
  minOrder: string;
}

const OFFERS_DATA: OfferItem[] = [
  {
    id: "off-1",
    title: "Flat 20% OFF on All Sanskrit Books",
    description: "Get instant 20% discount on entire Sanskrit Sahitya, Vyakaran, and Vedic literature collection.",
    code: "SARAS20",
    discountBadge: "20% OFF",
    validTill: "30 Nov 2026",
    category: "books",
    categoryLabel: "Physical Books",
    minOrder: "Min order ₹499",
  },
  {
    id: "off-2",
    title: "₹100 Flat Cashback on First Purchase",
    description: "Special welcome reward for new learners. Applied directly to cart on orders above ₹500.",
    code: "WELCOME100",
    discountBadge: "₹100 OFF",
    validTill: "15 Dec 2026",
    category: "special",
    categoryLabel: "Welcome Gift",
    minOrder: "Min order ₹500",
  },
  {
    id: "off-3",
    title: "Free DIGITAL BOOK with MCQ Test Series",
    description: "Unlock complete companion PDF study material free of cost when purchasing any online test package.",
    code: "EBOOKFREE",
    discountBadge: "FREE GIFT",
    validTill: "31 Dec 2026",
    category: "digital",
    categoryLabel: "Digital & Tests",
    minOrder: "On Test Series",
  },
  {
    id: "off-4",
    title: "Festive Study Combo 35% Mega Discount",
    description: "Extra 35% discount when you buy complete 4-book sets of NCERT Notes and Competitive Guides.",
    code: "FESTIVE35",
    discountBadge: "35% OFF",
    validTill: "25 Jan 2027",
    category: "books",
    categoryLabel: "Combo Sets",
    minOrder: "Min order ₹1,200",
  },
  {
    id: "off-5",
    title: "15% OFF for Verified Students & Teachers",
    description: "Special academic discount for registered Saraswatam educators and verified school students.",
    code: "EDU15",
    discountBadge: "15% OFF",
    validTill: "28 Feb 2027",
    category: "special",
    categoryLabel: "Special ID Card",
    minOrder: "No minimum",
  },
  {
    id: "off-6",
    title: "Speed Exam MCQ Test Bundle Offer",
    description: "Flat ₹150 off on All-India Mock Test Series with 50+ timed exam sets & detailed answer explanations.",
    code: "SPEED150",
    discountBadge: "₹150 OFF",
    validTill: "10 Jan 2027",
    category: "digital",
    categoryLabel: "Online Tests",
    minOrder: "Min order ₹600",
  },
];

export default function MyOffersSection() {
  const [filter, setFilter] = useState<string>("all");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [appliedCode, setAppliedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2500);
  };

  const handleApply = (code: string) => {
    setAppliedCode(code);
    setTimeout(() => {
      setAppliedCode(null);
    }, 4000);
  };

  const filteredOffers = OFFERS_DATA.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  return (
    <div className="account-card sectionCard">
      {/* Header Area */}
      <div className="account-header sectionHeader account-header-wrap">
        <div className="account-offers-header-info">
          <h2 className="account-title sectionTitle">
            <Tag size={22} color="#de9443" /> My Offers &amp; Coupons
          </h2>
          <p className="account-header-desc">
            Available coupons, promotional vouchers and discount codes tailored for your account.
          </p>
        </div>

        <Link href="/bookstore" className="account-button-outline btnViewAll account-offers-explore-btn">
          Explore Books <ArrowRight size={14} />
        </Link>
      </div>

      {/* Applied Success Toast */}
      {appliedCode && (
        <div className="account-offers-applied-banner">
          <div className="account-offers-applied-left">
            <CheckCircle2 size={20} color="#16a34a" />
            <span className="account-offers-applied-text">
              Coupon <strong>{appliedCode}</strong> applied successfully! It will be used at checkout.
            </span>
          </div>
          <Link href="/cart" className="account-offers-cart-link">
            Go to Cart &rarr;
          </Link>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="account-filter-tabs">
        {[
          { id: "all", label: `All Offers (${OFFERS_DATA.length})` },
          { id: "books", label: "Physical Books" },
          { id: "digital", label: "Digital & MCQ" },
          { id: "special", label: "Special Bonuses" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`account-filter-tab-btn ${
              filter === tab.id ? "account-filter-tab-btn-active" : ""
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Offers Cards Grid */}
      <div className="account-offers-grid">
        {filteredOffers.map((offer) => {
          const isCopied = copiedCode === offer.code;
          const isApplied = appliedCode === offer.code;

          return (
            <div key={offer.id} className="account-offer-card">
              <div>
                {/* Top Badge Row */}
                <div className="account-offer-top-row">
                  <span className="account-offer-discount-pill">
                    <Percent size={13} />
                    {offer.discountBadge}
                  </span>

                  <span className="account-offer-type-tag">
                    {offer.categoryLabel}
                  </span>
                </div>

                {/* Offer Title */}
                <h3 className="account-offer-title">{offer.title}</h3>

                {/* Short Description */}
                <p className="account-offer-desc">{offer.description}</p>

                {/* Coupon Code Block */}
                <div className="account-offer-code-box">
                  <div className="account-offer-code-left">
                    <span className="account-offer-code-label">Coupon Code</span>
                    <span className="account-offer-code-text">{offer.code}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(offer.code)}
                    className={`account-offer-copy-btn ${
                      isCopied ? "account-offer-copy-btn-copied" : ""
                    }`}
                    title="Copy coupon code"
                  >
                    {isCopied ? (
                      <>
                        <Check size={14} /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy size={14} /> Copy Code
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Bottom Meta & Action */}
              <div>
                <div className="account-offer-footer">
                  <span className="account-offer-expiry">
                    <Calendar size={13} color="#94a3b8" />
                    Valid till: <strong>{offer.validTill}</strong>
                  </span>
                  <span>{offer.minOrder}</span>
                </div>

                {/* Apply Now Button */}
                <button
                  type="button"
                  onClick={() => handleApply(offer.code)}
                  className={`account-offer-apply-btn ${
                    isApplied ? "account-offer-applied-btn" : ""
                  }`}
                >
                  {isApplied ? (
                    <>
                      <CheckCircle2 size={16} /> Applied!
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} /> Apply Now
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
