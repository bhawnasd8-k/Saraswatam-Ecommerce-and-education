"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  History,
  BookOpen,
  Download,
  FileCheck,
  Package,
  Calendar,
  CheckCircle2,
  Eye,
  ArrowRight,
  ExternalLink,
  X,
  CreditCard,
  FileText,
  Clock,
  Sparkles,
} from "lucide-react";
import "./account.css";

interface PurchaseItem {
  id: string;
  orderId: string;
  productName: string;
  productType: "PHYSICAL BOOK" | "DIGITAL BOOK" | "MCQ TEST SERIES";
  productImage: string;
  purchaseDate: string;
  amount: number;
  paymentStatus: "Paid" | "Completed" | "Processing";
  validity: string;
  isDigital: boolean;
  downloadUrl?: string;
  readUrl?: string;
  publisher?: string;
  totalItemsCount?: number;
}

const PURCHASES_DATA: PurchaseItem[] = [
  {
    id: "pur-1",
    orderId: "#SW12345677",
    productName: "Sanskrit Vyakaran Praveshika (Comprehensive Edition)",
    productType: "DIGITAL BOOK",
    productImage: "/img/book/books01.png",
    purchaseDate: "10 Oct 2026",
    amount: 249,
    paymentStatus: "Paid",
    validity: "Lifetime Access",
    isDigital: true,
    publisher: "Students Friends, Patna",
    downloadUrl: "#",
    readUrl: "/ebooks",
  },
  {
    id: "pur-2",
    orderId: "#SW12345676",
    productName: "Bhagavad Gita As It Is - Deluxe Hardbound Sanskrit Edition",
    productType: "PHYSICAL BOOK",
    productImage: "/img/book/01.png",
    purchaseDate: "05 Oct 2026",
    amount: 599,
    paymentStatus: "Completed",
    validity: "Delivered on 08 Oct 2026",
    isDigital: false,
    publisher: "Saraswatam Publications",
    totalItemsCount: 1,
  },
  {
    id: "pur-3",
    orderId: "#SW12345675",
    productName: "Class 10 Sanskrit Full Syllabus MCQ Series & Mock Exams",
    productType: "MCQ TEST SERIES",
    productImage: "/img/book/ram.png",
    purchaseDate: "28 Sep 2026",
    amount: 399,
    paymentStatus: "Paid",
    validity: "Valid till 31 Mar 2027",
    isDigital: false,
    publisher: "Saraswatam Academy",
  },
  {
    id: "pur-4",
    orderId: "#SW12345674",
    productName: "Balmanoranjini Sanskritgitika Illustrated Reader",
    productType: "DIGITAL BOOK",
    productImage: "/img/book/childs.png",
    purchaseDate: "15 Sep 2026",
    amount: 199,
    paymentStatus: "Paid",
    validity: "Lifetime Access",
    isDigital: true,
    publisher: "Chowkhamba Sanskrit Series",
    readUrl: "/ebooks",
  },
  {
    id: "pur-5",
    orderId: "#SW12345673",
    productName: "NCERT Mathematics 10th Standard with Vedic Solutions",
    productType: "PHYSICAL BOOK",
    productImage: "/img/book/01.png",
    purchaseDate: "02 Sep 2026",
    amount: 450,
    paymentStatus: "Completed",
    validity: "Delivered on 06 Sep 2026",
    isDigital: false,
    publisher: "NCERT & Saraswatam",
    totalItemsCount: 2,
  },
];

export default function PurchaseHistorySection() {
  const [filterType, setFilterType] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<PurchaseItem | null>(null);
  const [readingItem, setReadingItem] = useState<PurchaseItem | null>(null);

  const filteredPurchases = PURCHASES_DATA.filter((item) => {
    if (filterType === "all") return true;
    if (filterType === "physical") return item.productType === "PHYSICAL BOOK";
    if (filterType === "digital") return item.productType === "DIGITAL BOOK";
    if (filterType === "mcq") return item.productType === "MCQ TEST SERIES";
    return true;
  });

  return (
    <div className="account-card sectionCard">
      {/* Header Area */}
      <div className="account-header sectionHeader account-header-wrap">
        <div>
          <h2 className="account-title sectionTitle">
            <History size={22} color="#de9443" /> Purchase History
          </h2>
          <p className="account-header-desc">
            Comprehensive records of all your physical book orders, digital e-books, and test series.
          </p>
        </div>

        <Link href="/bookstore" className="account-button-outline btnViewAll">
          Browse More Items <ArrowRight size={14} />
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="account-filter-tabs-row">
        {[
          { id: "all", label: `All Purchases (${PURCHASES_DATA.length})` },
          { id: "physical", label: "Physical Books" },
          { id: "digital", label: "DIGITAL BOOK" },
          { id: "mcq", label: "MCQ Test Series" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterType(tab.id)}
            className={`account-history-tab-btn ${
              filterType === tab.id ? "account-history-tab-btn-active" : ""
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Purchases List */}
      <div className="account-purchases-col">
        {filteredPurchases.map((purchase) => {
          const isDigital = purchase.productType === "DIGITAL BOOK";
          const isMcq = purchase.productType === "MCQ TEST SERIES";

          const statusClass =
            purchase.paymentStatus === "Paid" || purchase.paymentStatus === "Completed"
              ? "account-purchase-status-paid"
              : "account-purchase-status-processing";

          const typeBadgeClass = isDigital
            ? "account-purchase-type-digital"
            : isMcq
            ? "account-purchase-type-mcq"
            : "account-purchase-type-physical";

          return (
            <div key={purchase.id} className="account-purchase-card">
              {/* Top Row: Order ID, Purchase Date & Payment Status */}
              <div className="account-purchase-card-top">
                <div className="account-purchase-order-group">
                  <span className="account-purchase-order-pill">
                    {purchase.orderId}
                  </span>
                  <span className="account-purchase-date-text">
                    <Calendar size={13} /> Purchased on {purchase.purchaseDate}
                  </span>
                </div>

                <div className="account-purchase-top-right">
                  <span className={`account-purchase-status-pill ${statusClass}`}>
                    <CheckCircle2 size={13} /> {purchase.paymentStatus}
                  </span>
                </div>
              </div>

              {/* Middle Row: Product Image, Details & Amount */}
              <div className="account-purchase-body">
                {/* Product Info Left */}
                <div className="account-purchase-product-left">
                  <img
                    src={purchase.productImage}
                    alt={purchase.productName}
                    className="account-purchase-img"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/img/book/01.png";
                    }}
                  />

                  <div>
                    {/* Product Type Badge */}
                    <div>
                      <span className={`account-purchase-type-badge ${typeBadgeClass}`}>
                        {purchase.productType}
                      </span>
                    </div>

                    <h3 className="account-purchase-prod-name">
                      {purchase.productName}
                    </h3>

                    {purchase.publisher && (
                      <p className="account-purchase-pub-text">
                        Publisher: {purchase.publisher}
                      </p>
                    )}

                    {/* Validity Info */}
                    <div className="account-purchase-val-row">
                      <Clock size={13} color="#94a3b8" />
                      <span>
                        Validity: <strong>{purchase.validity}</strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Amount & Actions Right */}
                <div className="account-purchase-right-block">
                  <div className="account-purchase-amount-text-wrap">
                    <span className="account-purchase-amount-sublabel">
                      Amount Paid
                    </span>
                    <div className="account-purchase-amount-value">
                      ₹{purchase.amount}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="account-purchase-action-group">
                    {/* View Details Button */}
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(purchase)}
                      className="account-btn-view-details"
                    >
                      <Eye size={14} /> View Details
                    </button>

                    {/* Read Now Button for DIGITAL BOOK */}
                    {isDigital && (
                      <button
                        type="button"
                        onClick={() => setReadingItem(purchase)}
                        className="account-btn-read-now"
                      >
                        <BookOpen size={14} /> Read Now
                      </button>
                    )}

                    {/* MCQ Test Series Action */}
                    {isMcq && (
                      <Link
                        href="/account?tab=mcq-tests"
                        className="account-purchase-btn-mcq-start"
                      >
                        <FileCheck size={14} /> Start Test
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* View Details Modal */}
      {selectedOrder && (
        <div
          className="account-modal-overlay"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="account-details-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              className="account-modal-close-btn"
            >
              <X size={20} />
            </button>

            <div className="account-invoice-header-row">
              <div className="account-invoice-modal-icon">
                <FileText size={22} />
              </div>
              <div>
                <h3 className="account-invoice-title">
                  Purchase Invoice Breakdown
                </h3>
                <span className="account-invoice-subtitle">
                  Order {selectedOrder.orderId} &bull; {selectedOrder.purchaseDate}
                </span>
              </div>
            </div>

            {/* Product Summary */}
            <div className="account-invoice-prod-summary">
              <img
                src={selectedOrder.productImage}
                alt={selectedOrder.productName}
                className="account-invoice-prod-img"
              />
              <div>
                <span className="account-details-label">
                  {selectedOrder.productType}
                </span>
                <h4 className="account-purchase-product-title">
                  {selectedOrder.productName}
                </h4>
                <div className="account-purchase-publisher">
                  Validity: <strong>{selectedOrder.validity}</strong>
                </div>
              </div>
            </div>

            {/* Price Details */}
            <div className="account-invoice-price-breakdown">
              <div className="account-invoice-price-row">
                <span>Subtotal</span>
                <span>₹{selectedOrder.amount}</span>
              </div>
              <div className="account-invoice-price-row">
                <span>Shipping &amp; Handling</span>
                <span className="account-invoice-free-badge">FREE</span>
              </div>
              <div className="account-invoice-price-row">
                <span>Tax &amp; GST</span>
                <span>Included</span>
              </div>
              <div className="account-invoice-total-row">
                <span>Total Paid</span>
                <span>₹{selectedOrder.amount}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="account-invoice-actions-row">
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="account-invoice-btn-close"
              >
                Close
              </button>

              <button
                type="button"
                onClick={() => {
                  const cleanId = selectedOrder.orderId.replace(/^#/, "");
                  window.open(`/invoice/${encodeURIComponent(cleanId)}/`, "_blank");
                  setSelectedOrder(null);
                }}
                className="account-invoice-btn-download"
              >
                <Download size={14} /> Download Receipt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Read Now Digital Viewer Modal */}
      {readingItem && (
        <div
          className="account-reader-modal-overlay"
          onClick={() => setReadingItem(null)}
        >
          <div
            className="account-reader-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setReadingItem(null)}
              className="account-modal-close-btn"
            >
              <X size={20} />
            </button>

            <div className="account-reader-icon-circle">
              <BookOpen size={28} />
            </div>

            <h3 className="account-reader-title">
              {readingItem.productName}
            </h3>
            <p className="account-reader-desc">
              Digital Book Access is verified for your account. You can read online or download the protected study PDF.
            </p>

            <div className="account-reader-info-box">
              <div className="account-reader-info-row">
                <span>Order ID:</span>
                <span>{readingItem.orderId}</span>
              </div>
              <div className="account-reader-info-row">
                <span>Access Level:</span>
                <span className="account-reader-info-val-green">Full Permanent Access</span>
              </div>
              <div className="account-reader-info-row-last">
                <span>Format:</span>
                <span>Encrypted PDF &bull; 416 Pages</span>
              </div>
            </div>

            <div className="account-reader-actions">
              <Link
                href="/account?tab=downloads"
                onClick={() => setReadingItem(null)}
                className="account-reader-btn-downloads"
              >
                <Download size={15} /> All DIGITAL BOOK
              </Link>

              <Link
                href="/ebooks"
                onClick={() => setReadingItem(null)}
                className="account-reader-btn-open"
              >
                <BookOpen size={15} /> Open Reader &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
