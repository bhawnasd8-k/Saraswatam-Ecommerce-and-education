"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface TestDetailPageProps {
  onNavigate?: (view: string) => void;
}

export default function TestDetailPage({ onNavigate }: TestDetailPageProps) {
  const router = useRouter();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleNav = (target: string) => {
    if (onNavigate) {
      onNavigate(target);
    } else {
      router.push(`/mcqbooks/${target}`);
    }
  };
  return (
    <div className="container py-4" style={{ maxWidth: "860px" }}>
      <div className="saras-card mb-4">
        <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
          <div>
            <span className="saras-badge-free mb-2 d-inline-block">Free</span>
            <h2 className="fw-bold m-0 fs-3">Sanskrit Mock Test – 01</h2>
          </div>
          <button className="saras-btn-outline btn-sm">
            <i className="fa-solid fa-share-nodes"></i> Share
          </button>
        </div>

        {/* Test Attributes Grid */}
        <div className="row g-3 mb-4">
          <div className="col-sm-4 col-6">
            <div className="p-3 rounded-3" style={{ background: "#FBF4EA", border: "1px solid #e8decf" }}>
              <span className="text-muted small d-block mb-1">Total Questions</span>
              <h5 className="fw-bold m-0 fs-5">100</h5>
            </div>
          </div>
          <div className="col-sm-4 col-6">
            <div className="p-3 rounded-3" style={{ background: "#FBF4EA", border: "1px solid #e8decf" }}>
              <span className="text-muted small d-block mb-1">Total Marks</span>
              <h5 className="fw-bold m-0 fs-5">100</h5>
            </div>
          </div>
          <div className="col-sm-4 col-6">
            <div className="p-3 rounded-3" style={{ background: "#FBF4EA", border: "1px solid #e8decf" }}>
              <span className="text-muted small d-block mb-1">Total Time</span>
              <h5 className="fw-bold m-0 fs-5">100 Minutes</h5>
            </div>
          </div>
          <div className="col-sm-4 col-6">
            <div className="p-3 rounded-3" style={{ background: "#FBF4EA", border: "1px solid #e8decf" }}>
              <span className="text-muted small d-block mb-1">Language</span>
              <h5 className="fw-bold m-0 fs-5">Hindi / Sanskrit</h5>
            </div>
          </div>
          <div className="col-sm-4 col-6">
            <div className="p-3 rounded-3" style={{ background: "#FBF4EA", border: "1px solid #e8decf" }}>
              <span className="text-muted small d-block mb-1">Attempts</span>
              <h5 className="fw-bold m-0 fs-5">10</h5>
            </div>
          </div>
          <div className="col-sm-4 col-6">
            <div className="p-3 rounded-3" style={{ background: "#FBF4EA", border: "1px solid #e8decf" }}>
              <span className="text-muted small d-block mb-1">Validity</span>
              <h5 className="fw-bold m-0 fs-5">1 Year</h5>
            </div>
          </div>
        </div>

        {/* About This Test */}
        <div className="mb-4">
          <h4 className="fw-bold fs-5 mb-2">About This Test</h4>
          <p className="text-secondary leading-relaxed">
            This test is designed for Sanskrit students to evaluate their preparation level.
            It includes questions from Grammar, Literature, Comprehension, and more.
          </p>
        </div>

        {/* Instructions */}
        <div className="mb-4">
          <h4 className="fw-bold fs-5 mb-3">Important Instructions</h4>
          <ul className="list-unstyled d-flex flex-column gap-2 text-secondary">
            <li className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-circle-check text-warning" style={{ color: "#DE9443" }}></i>
              Read each question carefully.
            </li>
            <li className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-circle-check text-warning" style={{ color: "#DE9443" }}></i>
              You can navigate between questions.
            </li>
            <li className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-circle-check text-warning" style={{ color: "#DE9443" }}></i>
              You can save questions for later review.
            </li>
            <li className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-circle-check text-warning" style={{ color: "#DE9443" }}></i>
              Do not refresh or close the browser.
            </li>
            <li className="d-flex align-items-center gap-2">
              <i className="fa-solid fa-circle-check text-warning" style={{ color: "#DE9443" }}></i>
              Submit the test after attempting all questions.
            </li>
          </ul>
        </div>

        {/* Bottom Actions */}
        <div className="d-flex flex-wrap gap-3 pt-3 border-top align-items-center">
          <button
            className="saras-btn-primary flex-grow-1 py-3 fs-5"
            onClick={() => {
              if (onNavigate) {
                onNavigate("instructions");
              } else {
                router.push("/checkout");
              }
            }}
          >
            <i className="fa-solid fa-bolt me-2"></i>
            BUY NOW
          </button>
          <button
            className="saras-btn-outline flex-grow-1 py-3 fs-5"
            onClick={() => {
              if (onNavigate) {
                onNavigate("cart");
              } else {
                router.push("/cart");
              }
            }}
          >
            <i className="fa-solid fa-cart-plus me-2"></i>
            ADD TO CART
          </button>
          <button
            className={`saras-btn-outline px-4 py-3 fs-4 ${isWishlisted ? "active" : ""}`}
            onClick={() => setIsWishlisted(!isWishlisted)}
            style={isWishlisted ? { backgroundColor: "var(--saras-orange-light)", color: "var(--saras-orange)" } : {}}
            title="Wishlist"
            aria-label="Wishlist"
          >
            <i className={`${isWishlisted ? "fa-solid" : "fa-regular"} fa-heart`}></i>
          </button>
        </div>
      </div>
    </div>
  );
}

