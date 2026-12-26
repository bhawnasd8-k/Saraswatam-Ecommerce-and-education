"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  X,
  CheckCircle2,
  Truck,
  Clock,
  XCircle,
  Download,
  MapPin,
  CreditCard,
  FileText,
  ChevronRight,
} from "lucide-react";
import styles from "./MyOrders.module.css";

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  type: "Book" | "E-Book" | "MCQ Test" | "Teachers";
  quantity: number;
  price: number;
  orderDate: string;
  status: "Delivered" | "Shipped" | "Processing" | "Cancelled";
  paymentStatus: "Paid" | "Pending" | "Refunded";
  shippingAddress?: {
    name: string;
    address: string;
    city: string;
    pincode: string;
    phone: string;
  };
  summary: {
    subtotal: number;
    discount: number;
    shipping: number;
    total: number;
  };
  invoiceUrl?: string;
  trackingUrl?: string;
  canCancel?: boolean;
}

interface OrderDetailsModalProps {
  order: OrderItem | null;
  onClose: () => void;
  onCancelOrder?: (orderId: string) => void;
}

export default function OrderDetailsModal({
  order,
  onClose,
  onCancelOrder,
}: OrderDetailsModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!order) return null;

  const getStatusBadge = () => {
    switch (order.status) {
      case "Delivered":
        return (
          <span className={`${styles.badge} ${styles.badgeDelivered}`}>
            <CheckCircle2 size={14} /> Delivered
          </span>
        );
      case "Shipped":
        return (
          <span className={`${styles.badge} ${styles.badgeShipped}`}>
            <Truck size={14} /> Shipped
          </span>
        );
      case "Processing":
        return (
          <span className={`${styles.badge} ${styles.badgeProcessing}`}>
            <Clock size={14} /> Processing
          </span>
        );
      case "Cancelled":
        return (
          <span className={`${styles.badge} ${styles.badgeCancelled}`}>
            <XCircle size={14} /> Cancelled
          </span>
        );
      default:
        return null;
    }
  };

  const stages = ["Order Placed", "Confirmed", "Shipped", "Delivered"];
  const getCurrentStageIndex = () => {
    if (order.status === "Delivered") return 3;
    if (order.status === "Shipped") return 2;
    if (order.status === "Processing") return 1;
    return 0; // Cancelled or just placed
  };
  const currentStageIndex = getCurrentStageIndex();

  const handleInvoiceDownload = () => {
    const cleanId = order.id.replace(/^#/, "");
    window.open(`/invoice/${encodeURIComponent(cleanId)}/`, "_blank");
  };

  return (
    <div
      className={styles.modalOverlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className={styles.modalCard}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={styles.modalHeader}>
          <div>
            <h3 id="modal-title" className={styles.modalTitle}>
              Order Details
            </h3>
            <span style={{ fontSize: "13px", color: "#64748b" }}>
              Order ID: <strong style={{ color: "#0f172a" }}>{order.id}</strong> • {order.orderDate}
            </span>
          </div>
          <button
            onClick={onClose}
            className={styles.closeBtn}
            aria-label="Close Modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className={styles.modalBody}>
          {/* Status & Timeline */}
          <div style={{ background: "#f8fafc", padding: "16px 20px", borderRadius: "14px", border: "1px solid #e2e8f0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#475569" }}>
                Current Status
              </span>
              {getStatusBadge()}
            </div>

            {order.status !== "Cancelled" && (
              <div className={styles.timeline}>
                {stages.map((stage, idx) => (
                  <div
                    key={stage}
                    className={`${styles.timelineStep} ${
                      idx <= currentStageIndex ? styles.stepActive : ""
                    }`}
                  >
                    <div className={styles.stepIcon}>
                      {idx <= currentStageIndex ? "✓" : idx + 1}
                    </div>
                    <span className={styles.stepLabel}>{stage}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Summary */}
          <div>
            <h4 style={{ fontSize: "15px", fontWeight: 700, color: "#050505", marginBottom: "12px" }}>
              Item Ordered
            </h4>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "14px", border: "1px solid #f1f5f9", borderRadius: "12px" }}>
              <img
                src={order.productImage}
                alt={order.productName}
                style={{ width: "64px", height: "64px", objectFit: "cover", borderRadius: "10px", background: "#f8fafc" }}
              />
              <div style={{ flex: 1 }}>
                <h5 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 4px 0", color: "#050505" }}>
                  {order.productName}
                </h5>
                <span style={{ fontSize: "13px", color: "#64748b" }}>
                  Category: {order.type} • Qty: {order.quantity}
                </span>
              </div>
              <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: "16px", fontWeight: 800, color: "#050505" }}>
                  ₹{order.price}
                </span>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          {order.shippingAddress && (
            <div>
              <h4 style={{ fontSize: "15px", fontWeight: 700, color: "#050505", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
                <MapPin size={16} color="#de9443" /> Shipping Address
              </h4>
              <div style={{ padding: "14px 18px", background: "#fcfbf9", border: "1px solid #f0e6d6", borderRadius: "12px", fontSize: "14px", color: "#4f536c", lineHeight: 1.6 }}>
                <p style={{ margin: 0, fontWeight: 700, color: "#050505" }}>{order.shippingAddress.name}</p>
                <p style={{ margin: "2px 0 0 0" }}>{order.shippingAddress.address}, {order.shippingAddress.city} - {order.shippingAddress.pincode}</p>
                <p style={{ margin: "2px 0 0 0" }}>Phone: {order.shippingAddress.phone}</p>
              </div>
            </div>
          )}

          {/* Financial Breakdown */}
          <div>
            <h4 style={{ fontSize: "15px", fontWeight: 700, color: "#050505", marginBottom: "12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <CreditCard size={16} color="#de9443" /> Payment Breakdown
            </h4>
            <div style={{ padding: "16px", border: "1px solid #f1f5f9", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "#475569" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Subtotal</span>
                <span>₹{order.summary.subtotal}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#16a34a" }}>
                <span>Discount</span>
                <span>-₹{order.summary.discount}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Shipping</span>
                <span>{order.summary.shipping === 0 ? "FREE" : `₹${order.summary.shipping}`}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "8px", borderTop: "1px solid #f1f5f9", fontWeight: 800, fontSize: "16px", color: "#050505" }}>
                <span>Total Amount Paid</span>
                <span style={{ color: "#de9443" }}>₹{order.summary.total}</span>
              </div>
            </div>
          </div>

          {/* Footer Actions inside Modal */}
          <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", paddingTop: "12px", borderTop: "1px solid #f1f5f9" }}>
            <button
              onClick={handleInvoiceDownload}
              className={styles.btnSecondary}
            >
              <Download size={15} /> Download Invoice
            </button>

            {order.status === "Shipped" && (
              <Link href="/track-order" className={styles.btnPrimary}>
                <Truck size={15} /> Track Package
              </Link>
            )}

            {order.status === "Processing" && onCancelOrder && (
              <button
                onClick={() => {
                  onCancelOrder(order.id);
                  onClose();
                }}
                className={styles.btnCancel}
              >
                Cancel Order
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
