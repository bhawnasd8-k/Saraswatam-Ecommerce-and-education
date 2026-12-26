"use client";

import React from "react";
import { Check, Truck, Circle } from "lucide-react";
import styles from "./OrderProgress.module.css";

interface OrderStep {
  title: string;
  date: string;
  desc: string;
  status: "completed" | "current" | "upcoming";
}

export default function OrderProgress() {
  const steps: OrderStep[] = [
    {
      title: "Order Placed",
      date: "28 Apr 2024",
      desc: "Order confirmed & verified",
      status: "completed",
    },
    {
      title: "Processing",
      date: "29 Apr 2024",
      desc: "Packed & quality inspection completed",
      status: "completed",
    },
    {
      title: "Shipped",
      date: "30 Apr 2024",
      desc: "In transit with BlueDart Express",
      status: "current",
    },
    {
      title: "Out For Delivery",
      date: "Expected 01 May",
      desc: "Will be out with delivery executive",
      status: "upcoming",
    },
    {
      title: "Delivered",
      date: "Expected 02 May",
      desc: "Package will reach your address",
      status: "upcoming",
    },
  ];

  const completedCount = steps.filter(
    (s) => s.status === "completed" || s.status === "current"
  ).length;
  const progressPercent = Math.round((completedCount / steps.length) * 100);

  return (
    <div style={{ width: "100%" }}>
      {/* 1. DESKTOP / TABLET STEPPER (>= 768px) */}
      <div className={styles.desktopStepper}>
        {steps.map((step, index) => {
          const isCompleted = step.status === "completed";
          const isCurrent = step.status === "current";
          const isUpcoming = step.status === "upcoming";

          return (
            <div className={styles.desktopStepItem} key={index}>
              {/* Connecting Line to next step */}
              {index !== steps.length - 1 && (
                <div
                  className={`${styles.desktopConnectingLine} ${
                    isCompleted ? styles.lineCompleted : styles.lineUpcoming
                  }`}
                />
              )}

              {/* Step Circle */}
              <div
                className={`${styles.desktopCircle} ${
                  isCompleted
                    ? styles.circleCompleted
                    : isCurrent
                    ? styles.circleCurrent
                    : styles.circleUpcoming
                }`}
              >
                {isCompleted && <Check size={18} strokeWidth={2.8} />}
                {isCurrent && <Truck size={18} strokeWidth={2.4} />}
                {isUpcoming && <Circle size={10} fill="#94a3b8" stroke="none" />}
              </div>

              {/* Title & Date */}
              <h6 className={styles.desktopTitle} title={step.title}>
                {step.title}
              </h6>
              <span className={styles.desktopDate}>{step.date}</span>
            </div>
          );
        })}
      </div>

      {/* 2. MOBILE STEPPER (< 768px) */}
      <div className={styles.mobileWrapper}>
        {/* Mobile Summary Status Banner */}
        <div className={styles.mobileSummaryCard}>
          <div className={styles.summaryHeader}>
            <span className={styles.statusPill}>
              <span className={styles.statusPillDot} />
              In Transit • Shipped
            </span>
            <span className={styles.summaryDelivery}>
              Delivery by <strong>02 May 2024</strong>
            </span>
          </div>

          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "11px",
                fontWeight: 600,
                color: "#64748b",
                marginBottom: "4px",
              }}
            >
              <span>Step 3 of 5</span>
              <span>{progressPercent}% Complete</span>
            </div>
            <div className={styles.progressBarTrack}>
              <div
                className={styles.progressBarFill}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Vertical Step-by-Step Timeline */}
        <div className={styles.mobileTimeline}>
          {steps.map((step, index) => {
            const isCompleted = step.status === "completed";
            const isCurrent = step.status === "current";
            const isUpcoming = step.status === "upcoming";

            return (
              <div className={styles.mobileStepRow} key={index}>
                {/* Vertical Indicator */}
                <div className={styles.mobileIndicatorCol}>
                  {index !== steps.length - 1 && (
                    <div
                      className={`${styles.mobileVerticalLine} ${
                        isCompleted ? styles.lineCompleted : styles.lineUpcoming
                      }`}
                    />
                  )}

                  <div
                    className={`${styles.mobileCircle} ${
                      isCompleted
                        ? styles.circleCompleted
                        : isCurrent
                        ? styles.circleCurrent
                        : styles.circleUpcoming
                    }`}
                  >
                    {isCompleted && <Check size={16} strokeWidth={2.8} />}
                    {isCurrent && <Truck size={15} strokeWidth={2.4} />}
                    {isUpcoming && (
                      <Circle size={8} fill="#94a3b8" stroke="none" />
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className={styles.mobileContentCol}>
                  <div className={styles.mobileTitleRow}>
                    <h6 className={styles.mobileTitle}>{step.title}</h6>
                    <span
                      className={`${styles.mobileBadge} ${
                        isCompleted
                          ? styles.badgeCompleted
                          : isCurrent
                          ? styles.badgeCurrent
                          : styles.badgeUpcoming
                      }`}
                    >
                      {isCompleted
                        ? "Completed"
                        : isCurrent
                        ? "In Transit"
                        : "Pending"}
                    </span>
                  </div>

                  <p className={styles.mobileDate}>{step.date}</p>
                  <p className={styles.mobileDesc}>{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
