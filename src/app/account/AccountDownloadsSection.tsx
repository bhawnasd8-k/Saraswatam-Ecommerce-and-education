"use client";

import React from "react";
import Link from "next/link";
import {
  Download,
  FileText,
  Calendar,
  ArrowRight,
  PackageX,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { getUserPurchasedDownloads, PurchasedDownload } from "./accountService";
import "./account.css";

interface AccountDownloadsSectionProps {
  userId: string;
}

export default function AccountDownloadsSection({ userId }: AccountDownloadsSectionProps) {
  const purchasedDownloads: PurchasedDownload[] = getUserPurchasedDownloads(userId);

  return (
    <div className="account-card sectionCard">
      {/* Header */}
      <div className="account-header sectionHeader account-header-wrap">
        <div>
          <h2 className="account-title sectionTitle">
            <Download size={22} color="#de9443" /> My DIGITAL BOOK
          </h2>
          <p className="account-header-desc">
            Access e-books, study notes and PDF documents unlocked from your paid orders.
          </p>
        </div>

        {purchasedDownloads.length > 0 && (
          <Link href="/bookstore" className="account-button-outline btnViewAll">
            Browse More Books <ArrowRight size={14} />
          </Link>
        )}
      </div>

      {/* Purchased Downloads List */}
      {purchasedDownloads.length > 0 ? (
        <div className="account-dl-grid">
          {purchasedDownloads.map((dl) => (
            <div key={dl.id} className="account-dl-card-item">
              <div>
                {/* Top Row: Image Cover & Badges */}
                <div className="account-dl-card-header">
                  <img
                    src={dl.coverImage}
                    alt={dl.title}
                    className="account-dl-cover-img"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/img/book/01.png";
                    }}
                  />

                  <div className="account-dl-info-col">
                    <div className="account-dl-badge-row">
                      <span className="account-dl-filetype-badge">
                        {dl.fileType}
                      </span>
                      <span className="account-dl-filesize-badge">
                        {dl.fileSize}
                      </span>
                    </div>

                    <h3 className="account-dl-title-text">
                      {dl.title}
                    </h3>
                  </div>
                </div>

                {/* Purchase Info */}
                <div className="account-dl-meta-box">
                  <span className="account-dl-meta-date">
                    <Calendar size={13} /> {dl.purchaseDate}
                  </span>
                  <span className="account-dl-meta-order">{dl.orderId}</span>
                </div>
              </div>

              {/* Secure Download Button */}
              <a
                href={dl.downloadUrl}
                download="saraswatam-book.pdf"
                className="account-dl-btn-download"
              >
                <Download size={17} /> DIGITAL BOOK PDF
              </a>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="account-dl-empty-wrap">
          <div className="account-dl-empty-icon">
            <Download size={32} />
          </div>

          <h3 className="account-dl-empty-title">
            You don&apos;t have any DIGITAL BOOK products yet.
          </h3>

          <p className="account-dl-empty-desc">
            Explore our educational bookstore for e-books, Sanskrit study notes, and digital PDFs. Purchased e-books will appear here instantly.
          </p>

          <Link
            href="/bookstore"
            className="btnViewAll account-dl-empty-cta"
          >
            Explore Books <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
