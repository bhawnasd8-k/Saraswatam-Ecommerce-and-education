"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  Coins,
  ArrowRight,
  TrendingUp,
  Clock,
  Sparkles,
  Gift,
  CheckCircle2,
  X,
  Copy,
  Check,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import "./account.css";

interface PointsActivity {
  id: string;
  date: string;
  activity: string;
  points: number;
  type: "earned" | "used";
  status: "Credited" | "Redeemed" | "Pending";
}

const INITIAL_ACTIVITIES: PointsActivity[] = [
  {
    id: "act-1",
    date: "24 Oct 2026",
    activity: "Order #SW12345677 - Purchased NCERT Maths & Sanskrit Books",
    points: 250,
    type: "earned",
    status: "Credited",
  },
  {
    id: "act-2",
    date: "18 Oct 2026",
    activity: "Completed MCQ Practice Test Series - Grade 10 Sanskrit",
    points: 100,
    type: "earned",
    status: "Credited",
  },
  {
    id: "act-3",
    date: "12 Oct 2026",
    activity: "Redeemed for ₹50 Discount Voucher (Voucher Code: SW-PTS50)",
    points: 500,
    type: "used",
    status: "Redeemed",
  },
  {
    id: "act-4",
    date: "02 Oct 2026",
    activity: "Account Registration & Educational Profile Setup Bonus",
    points: 200,
    type: "earned",
    status: "Credited",
  },
  {
    id: "act-5",
    date: "25 Sep 2026",
    activity: "Order #SW12345674 - Valmiki Ramayana Deluxe Set Purchase",
    points: 350,
    type: "earned",
    status: "Credited",
  },
  {
    id: "act-6",
    date: "10 Sep 2026",
    activity: "Redeemed for ₹25 Discount Voucher on Cart",
    points: 250,
    type: "used",
    status: "Redeemed",
  },
];

export default function MyRedeemPointsSection() {
  const [totalPoints, setTotalPoints] = useState(2450);
  const [availablePoints, setAvailablePoints] = useState(1800);
  const [earnedPoints, setEarnedPoints] = useState(3200);
  const [usedPoints, setUsedPoints] = useState(750);
  const [activities, setActivities] = useState<PointsActivity[]>(INITIAL_ACTIVITIES);

  // Redeem modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVoucherTier, setSelectedVoucherTier] = useState<number>(500);
  const [generatedVoucher, setGeneratedVoucher] = useState<string | null>(null);
  const [copiedVoucher, setCopiedVoucher] = useState(false);

  const handleOpenRedeem = () => {
    setGeneratedVoucher(null);
    setCopiedVoucher(false);
    setIsModalOpen(true);
  };

  const handleConfirmRedeem = () => {
    if (availablePoints < selectedVoucherTier) {
      alert("You do not have enough available points for this tier.");
      return;
    }

    const discountAmount = Math.floor(selectedVoucherTier / 10);
    const voucherCode = `REDEEM${discountAmount}-${Math.floor(1000 + Math.random() * 9000)}`;

    setAvailablePoints((prev) => prev - selectedVoucherTier);
    setUsedPoints((prev) => prev + selectedVoucherTier);

    const newActivity: PointsActivity = {
      id: `act-${Date.now()}`,
      date: "Just now",
      activity: `Redeemed for ₹${discountAmount} Discount Voucher (Code: ${voucherCode})`,
      points: selectedVoucherTier,
      type: "used",
      status: "Redeemed",
    };

    setActivities((prev) => [newActivity, ...prev]);
    setGeneratedVoucher(voucherCode);
  };

  const handleCopyVoucher = () => {
    if (generatedVoucher && typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(generatedVoucher);
      setCopiedVoucher(true);
      setTimeout(() => setCopiedVoucher(false), 2500);
    }
  };

  return (
    <div className="account-card sectionCard">
      {/* Header Area */}
      <div className="account-header sectionHeader account-header-gap12">
        <div className="account-header-info">
          <h2 className="account-title sectionTitle">
            <Award size={22} color="#de9443" /> My Redeem Points
          </h2>
          <p className="account-header-desc">
            Earn loyalty points on every book purchase and test series, and redeem them for instant discounts.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenRedeem}
          className="redeemBtn"
        >
          <Sparkles size={16} /> Redeem Points
        </button>
      </div>

      {/* 4 Summary Stat Cards */}
      <div className="pointsStatsGrid">
        {/* Card 1: Total Points */}
        <div className="pointCardItem account-point-card-orange">
          <div className="pointCardTop">
            <span className="pointCardLabel account-point-label-orange">
              Total Redeem Points
            </span>
            <div className="pointCardIcon account-point-icon-orange">
              <Coins size={18} />
            </div>
          </div>
          <div className="pointCardValue account-point-value-orange">
            {totalPoints.toLocaleString()}
          </div>
        </div>

        {/* Card 2: Points Available for Next Purchase */}
        <div className="pointCardItem account-point-card-green">
          <div className="pointCardTop">
            <span className="pointCardLabel account-point-label-green">
              Available for Purchase
            </span>
            <div className="pointCardIcon account-point-icon-green">
              <Sparkles size={18} />
            </div>
          </div>
          <div className="pointCardValue account-point-value-green">
            {availablePoints.toLocaleString()}
          </div>
        </div>

        {/* Card 3: Points Earned */}
        <div className="pointCardItem account-point-card-blue">
          <div className="pointCardTop">
            <span className="pointCardLabel account-point-label-blue">
              Total Points Earned
            </span>
            <div className="pointCardIcon account-point-icon-blue">
              <TrendingUp size={18} />
            </div>
          </div>
          <div className="pointCardValue account-point-value-blue">
            {earnedPoints.toLocaleString()}
          </div>
        </div>

        {/* Card 4: Points Used */}
        <div className="pointCardItem account-point-card-purple">
          <div className="pointCardTop">
            <span className="pointCardLabel account-point-label-purple">
              Points Used
            </span>
            <div className="pointCardIcon account-point-icon-purple">
              <Gift size={18} />
            </div>
          </div>
          <div className="pointCardValue account-point-value-purple">
            {usedPoints.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Rewards How-it-works Banner */}
      <div className="pointsBanner">
        <div className="pointsBannerLeft">
          <div className="pointsBannerIcon">
            <HelpCircle size={22} />
          </div>
          <div>
            <h4 className="pointsBannerTitle">
              How Redeem Points Work at Saraswatam
            </h4>
            <p className="pointsBannerDesc">
              Earn <strong>10 Points</strong> for every ₹100 spent. Convert <strong>100 Points</strong> to <strong>₹10.00</strong> direct discount on your cart.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Points Activity Section */}
      <div>
        <div className="account-activity-header-bar">
          <h3 className="account-activity-title-text">
            <Clock size={18} color="#de9443" /> Recent Points Activity
          </h3>
          <span className="account-activity-count-text">
            Showing last {activities.length} transactions
          </span>
        </div>

        {/* Desktop Table View */}
        <div className="activityTableDesktop">
          <table className="account-points-table">
            <thead>
              <tr className="account-points-thead-row">
                <th className="account-points-th">Date</th>
                <th className="account-points-th-wide">Activity</th>
                <th className="account-points-th-right">Points</th>
                <th className="account-points-th-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((item, index) => {
                const isEarned = item.type === "earned";
                const isLast = index === activities.length - 1;
                const trClass = `account-points-table-tr ${index % 2 === 1 ? "account-points-table-tr-alt" : ""} ${isLast ? "account-points-table-tr-last" : ""}`.trim();

                const statusClass = item.status === "Credited"
                  ? "account-status-credited"
                  : item.status === "Redeemed"
                    ? "account-status-redeemed"
                    : "account-status-pending";

                return (
                  <tr key={item.id} className={trClass}>
                    <td className="account-points-td-date">
                      {item.date}
                    </td>

                    <td className="account-points-td-activity">
                      {item.activity}
                    </td>

                    <td className={isEarned ? "account-points-td-points-earned" : "account-points-td-points-used"}>
                      {isEarned ? `+${item.points} pts` : `-${item.points} pts`}
                    </td>

                    <td className="account-points-td-status">
                      <span className={`account-status-pill ${statusClass}`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Card List View (Clean & Native Responsive) */}
        <div className="activityListMobile">
          {activities.map((item) => {
            const isEarned = item.type === "earned";
            const statusClass = item.status === "Credited"
              ? "account-status-credited"
              : item.status === "Redeemed"
                ? "account-status-redeemed"
                : "account-status-pending";

            return (
              <div key={item.id} className="account-mobile-activity-card">
                <div className="account-mobile-card-top">
                  <span className="account-mobile-card-date">
                    {item.date}
                  </span>
                  <span className={`account-mobile-status-pill ${statusClass}`}>
                    {item.status}
                  </span>
                </div>

                <p className="account-mobile-card-title">
                  {item.activity}
                </p>

                <div className="account-mobile-card-bottom">
                  <span className="account-mobile-label-text">Points:</span>
                  <span className={isEarned ? "account-mobile-val-earned" : "account-mobile-val-used"}>
                    {isEarned ? `+${item.points} pts` : `-${item.points} pts`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Redeem Points Modal */}
      {isModalOpen && (
        <div
          className="account-modal-overlay"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="account-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="account-modal-close-btn"
            >
              <X size={20} />
            </button>

            {/* Modal Content */}
            <div className="account-modal-header-center">
              <div className="account-modal-award-icon">
                <Award size={28} />
              </div>
              <h3 className="account-modal-award-title">
                Redeem Reward Points
              </h3>
              <p className="account-modal-award-sub">
                You have <strong>{availablePoints} points</strong> available (₹{Math.floor(availablePoints / 10)} Value).
              </p>
            </div>

            {!generatedVoucher ? (
              <>
                <div className="account-modal-tier-wrapper">
                  <label className="account-modal-tier-label">
                    Choose Discount Tier to Convert:
                  </label>

                  <div className="account-modal-tier-list">
                    {[
                      { pts: 250, value: 25 },
                      { pts: 500, value: 50 },
                      { pts: 1000, value: 100 },
                      { pts: 1500, value: 150 },
                    ].map((tier) => {
                      const isSelected = selectedVoucherTier === tier.pts;
                      const isAffordable = availablePoints >= tier.pts;

                      return (
                        <button
                          key={tier.pts}
                          type="button"
                          disabled={!isAffordable}
                          onClick={() => setSelectedVoucherTier(tier.pts)}
                          className={`account-voucher-tier-btn ${
                            isSelected ? "account-voucher-tier-btn-selected" : ""
                          } ${!isAffordable ? "account-voucher-tier-btn-disabled" : ""}`}
                        >
                          <div className="account-voucher-tier-left">
                            <span className="account-voucher-tier-title">
                              ₹{tier.value} Instant Voucher
                            </span>
                            <div className="account-voucher-tier-cost">
                              Costs {tier.pts} Points
                            </div>
                          </div>
                          <span
                            className={`account-voucher-tier-status ${
                              isSelected ? "account-voucher-tier-status-selected" : ""
                            }`}
                          >
                            {isSelected ? "Selected ✓" : "Select"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="account-modal-btn-row">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="account-modal-btn-cancel"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmRedeem}
                    className="account-modal-btn-confirm"
                  >
                    Generate Voucher
                  </button>
                </div>
              </>
            ) : (
              <div className="account-voucher-ready-center">
                <div className="account-voucher-success-box">
                  <span className="account-voucher-success-label">
                    YOUR VOUCHER IS READY!
                  </span>
                  <div className="account-voucher-code-display">
                    {generatedVoucher}
                  </div>
                  <p className="account-voucher-success-desc">
                    Apply this code at checkout for your discount.
                  </p>
                </div>

                <div className="account-voucher-actions">
                  <button
                    type="button"
                    onClick={handleCopyVoucher}
                    className={`account-voucher-copy-btn ${
                      copiedVoucher ? "account-voucher-copy-btn-copied" : ""
                    }`}
                  >
                    {copiedVoucher ? (
                      <>
                        <Check size={16} /> Copied!
                      </>
                    ) : (
                      <>
                        <Copy size={16} /> Copy Code
                      </>
                    )}
                  </button>

                  <Link
                    href="/cart"
                    className="account-voucher-cart-btn"
                  >
                    Apply in Cart &rarr;
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="account-voucher-close-link"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
