"use client";

import React from "react";
import OrderInfo from "../components/OrderInfo";
import TrackingTimeline from "../components/TrackingTimeline";
import OrderProgress from "../components/OrderProgress";

export interface TrackOrderClientProps {
  embedded?: boolean;
}

export default function TrackOrderClient({ embedded = false }: TrackOrderClientProps) {
  const content = (
    <div className="card border-0 shadow-sm rounded-4">
      <div className="card-body p-lg-5 p-3">
        {/* Heading */}
        <h3 className="mb-1">Track Your Order</h3>
        <p className="text-muted mb-4">
          Order ID : <strong className="ms-2">#SW12345677</strong>
        </p>

        {/* Progress */}
        <OrderProgress />

        <div className="row mt-5">
          <div className="col-lg-6 mb-4">
            <OrderInfo />
          </div>

          <div className="col-lg-6 mb-4">
            <TrackingTimeline />
          </div>
        </div>

        {/* Bottom Card */}
        <div className="card border rounded-4 mt-4">
          <div className="card-body">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <p className="mb-1 fw-semibold">
                  📦 You will be notified when your order is out for delivery.
                </p>
                <small className="text-muted">
                  Have Questions? Our support team is here to help you.
                </small>
              </div>

              <div className="col-lg-6 d-flex align-items-center flex-wrap gap-2 justify-content-lg-end mt-3 mt-lg-0">
                <a href="https://wa.me/917669697444" target="_blank" rel="noopener noreferrer" className="theme-btn text-decoration-none d-inline-flex align-items-center">
                  Chat with Us
                </a>
                <a href="tel:+917669697444" className="btn btn-outline-dark text-decoration-none d-inline-flex align-items-center">
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <section className="section-padding">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-12">{content}</div>
        </div>
      </div>
    </section>
  );
}
