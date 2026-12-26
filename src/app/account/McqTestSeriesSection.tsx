"use client";

import React from "react";
import Link from "next/link";
import {
  FileCheck,
  BookOpen,
  CheckCircle2,
  Calendar,
  ArrowRight,
  PlayCircle,
  PackageX,
  Award,
} from "lucide-react";
import { getUserPurchasedMCQTests, PurchasedMCQTest } from "./accountService";
import "./account.css";

interface McqTestSeriesSectionProps {
  userId: string;
}

export default function McqTestSeriesSection({ userId }: McqTestSeriesSectionProps) {
  const purchasedTests: PurchasedMCQTest[] = getUserPurchasedMCQTests(userId);

  return (
    <div className="account-card sectionCard">
      {/* Header */}
      <div className="account-header sectionHeader account-header-wrap">
        <div>
          <h2 className="account-title sectionTitle">
            <FileCheck size={22} color="#de9443" /> MCQ Test Series
          </h2>
          <p className="account-header-desc">
            Access online test series unlocked from your completed orders.
          </p>
        </div>

        {purchasedTests.length > 0 && (
          <Link href="/mcqbooks" className="account-button-outline btnViewAll">
            Browse More Tests <ArrowRight size={14} />
          </Link>
        )}
      </div>

      {/* Purchased MCQ Tests Grid */}
      {purchasedTests.length > 0 ? (
        <div className="account-mcq-grid">
          {purchasedTests.map((test) => (
            <div key={test.id} className="account-mcq-card-item">
              <div>
                {/* Category Pill & Validity Badge */}
                <div className="account-mcq-card-header">
                  <span className="account-mcq-subject-badge">
                    {test.subject}
                  </span>

                  <span className="account-mcq-validity-badge">
                    <CheckCircle2 size={13} /> {test.validityStatus}
                  </span>
                </div>

                {/* Title */}
                <h3 className="account-mcq-card-title">
                  {test.title}
                </h3>

                {/* Meta Information */}
                <div className="account-mcq-meta-box">
                  <div className="account-mcq-meta-tests">
                    <BookOpen size={15} color="#de9443" /> {test.numberOfTests}
                  </div>
                  <div className="account-mcq-meta-date">
                    <Calendar size={15} color="#64748b" /> Purchased on {test.purchaseDate} ({test.orderId})
                  </div>
                </div>
              </div>

              {/* Start Test CTA Button */}
              <Link
                href={test.startTestUrl}
                className="account-mcq-btn-cta"
              >
                <PlayCircle size={18} /> Start Test
              </Link>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="account-mcq-empty-wrap">
          <div className="account-mcq-empty-icon">
            <FileCheck size={32} />
          </div>

          <h3 className="account-mcq-empty-title">
            You haven&apos;t purchased any MCQ Test Series yet.
          </h3>

          <p className="account-mcq-empty-desc">
            Enroll in our top-rated Sanskrit and competitive exam MCQ test series to practice online with real exam timers and instant score reports.
          </p>

          <Link
            href="/mcqbooks"
            className="btnViewAll account-mcq-empty-cta"
          >
            Explore Test Series <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
