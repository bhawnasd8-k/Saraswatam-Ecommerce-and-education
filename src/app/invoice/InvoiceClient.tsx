"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Printer,
  Download,
  ArrowLeft,
  Globe,
  Mail,
  Phone,
  FileText,
  Calendar,
  FileCheck,
  ShieldCheck,
  CreditCard,
  Wallet,
  Truck,
  User,
  MapPin,
  PhoneCall,
  Info,
  PenTool,
} from "lucide-react";
import { getInvoiceData, InvoiceData } from "./invoiceData";
import "./invoice.css";

interface InvoiceClientProps {
  orderId?: string;
  initialData?: InvoiceData;
}

function InvoiceContent({ orderId, initialData }: InvoiceClientProps) {
  const searchParams = useSearchParams();
  const queryOrderId = searchParams?.get("orderId");
  const effectiveOrderId = queryOrderId || orderId;

  const [data, setData] = useState<InvoiceData>(() => initialData || getInvoiceData(effectiveOrderId));

  // Isolate page: hide website header, footer, and floating buttons
  useEffect(() => {
    document.body.classList.add("invoice-page-active");

    // Dynamic resolution on client if orderId was provided
    if (!initialData && effectiveOrderId) {
      const resolved = getInvoiceData(effectiveOrderId);
      setData(resolved);
    }

    return () => {
      document.body.classList.remove("invoice-page-active");
    };
  }, [effectiveOrderId, initialData]);

  // Set document title dynamically for clean PDF file naming
  useEffect(() => {
    const cleanId = (data.orderInfo.orderId || "Invoice").replace(/[^a-zA-Z0-9_-]/g, "_");
    const prevTitle = document.title;
    document.title = `Saraswatam_Tax_Invoice_${cleanId}`;
    return () => {
      document.title = prevTitle;
    };
  }, [data.orderInfo.orderId]);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleDownloadPDF = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const formatCurrency = (val: number) => {
    return `₹${val.toLocaleString("en-IN")}`;
  };

  return (
    <div className="invoice-standalone-root">
      {/* ------------------------------------------------------------------
          TOP ACTION BAR (Screen Only - Hidden in Print / PDF)
          ------------------------------------------------------------------ */}
      <aside className="invoice-action-bar no-print" aria-label="Invoice Controls">
        <div className="invoice-action-bar-inner">
          <div className="invoice-action-left">
            <Link href="/account/purchase-history" className="invoice-btn-back">
              <ArrowLeft size={15} />
              <span>Back to Orders</span>
            </Link>

            <div className="invoice-action-title-group">
              <span className="invoice-action-title">Tax Invoice Viewer</span>
              <span className="invoice-action-subtitle">
                Order ID: {data.orderInfo.orderId}
              </span>
            </div>
          </div>

          <div className="invoice-action-right">
            <button
              type="button"
              onClick={handlePrint}
              className="invoice-btn-print"
              title="Print A4 Tax Invoice"
            >
              <Printer size={15} />
              <span>Print Invoice</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPDF}
              className="invoice-btn-download"
              title="Save or Download as PDF"
            >
              <Download size={15} />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ------------------------------------------------------------------
          A4 INVOICE SHEET (Premium Saraswatam Heritage Branded Document)
          ------------------------------------------------------------------ */}
      <main className="invoice-page-container">
        <article className="invoice-sheet" id="printable-invoice">
          {/* Subtle Decorative Gold Corner Accents */}
          <div className="invoice-corner-ornament invoice-corner-tl" aria-hidden="true">
            <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 41V12C3 7.02944 7.02944 3 12 3H41" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M8 41V15C8 11.134 11.134 8 15 8H41" stroke="#dfc896" strokeWidth="0.8" strokeLinecap="round" />
              <circle cx="12" cy="12" r="2.5" fill="#c5a059" />
              <circle cx="22" cy="6" r="1.2" fill="#c5a059" />
              <circle cx="6" cy="22" r="1.2" fill="#c5a059" />
            </svg>
          </div>
          <div className="invoice-corner-ornament invoice-corner-tr" aria-hidden="true">
            <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M41 41V12C41 7.02944 36.9706 3 32 3H3" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M36 41V15C36 11.134 32.866 8 29 8H3" stroke="#dfc896" strokeWidth="0.8" strokeLinecap="round" />
              <circle cx="32" cy="12" r="2.5" fill="#c5a059" />
              <circle cx="22" cy="6" r="1.2" fill="#c5a059" />
              <circle cx="38" cy="22" r="1.2" fill="#c5a059" />
            </svg>
          </div>
          <div className="invoice-corner-ornament invoice-corner-bl" aria-hidden="true">
            <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 3V32C3 36.9706 7.02944 41 12 41H41" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M8 3V29C8 32.866 11.134 36 15 36H41" stroke="#dfc896" strokeWidth="0.8" strokeLinecap="round" />
              <circle cx="12" cy="32" r="2.5" fill="#c5a059" />
              <circle cx="22" cy="38" r="1.2" fill="#c5a059" />
              <circle cx="6" cy="22" r="1.2" fill="#c5a059" />
            </svg>
          </div>
          <div className="invoice-corner-ornament invoice-corner-br" aria-hidden="true">
            <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M41 3V32C41 36.9706 36.9706 41 32 41H3" stroke="#c5a059" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M36 3V29C36 32.866 32.866 36 29 36H3" stroke="#dfc896" strokeWidth="0.8" strokeLinecap="round" />
              <circle cx="32" cy="32" r="2.5" fill="#c5a059" />
              <circle cx="22" cy="38" r="1.2" fill="#c5a059" />
              <circle cx="38" cy="22" r="1.2" fill="#c5a059" />
            </svg>
          </div>

          {/* ==============================================================
              1. HEADER (Saraswatam Logo + TAX INVOICE + Contact Info)
              ============================================================== */}
          <header className="invoice-header-box">
            {/* Left Column: Official Saraswatam Logo */}
            <div className="invoice-header-col-left">
              <img
                src="/img/logo/logo.jpg"
                alt="Saraswatam Publication"
                className="invoice-header-logo-img"
              />
            </div>

            {/* Vertical Divider 1 */}
            <div className="invoice-header-vdivider" aria-hidden="true">
              <span className="invoice-divider-line"></span>
              <span className="invoice-gold-diamond">◆</span>
              <span className="invoice-divider-line"></span>
            </div>

            {/* Center Column: Tax Invoice Title & Heritage Ornament */}
            <div className="invoice-header-col-center">
              <h1 className="invoice-main-title">TAX INVOICE</h1>
              <div className="invoice-title-ornament" aria-hidden="true">
                <span className="invoice-ornament-line"></span>
                <span className="invoice-ornament-motif">✦</span>
                <span className="invoice-ornament-line"></span>
              </div>
              <p className="invoice-copy-type">Original for Recipient</p>
            </div>

            {/* Vertical Divider 2 */}
            <div className="invoice-header-vdivider" aria-hidden="true">
              <span className="invoice-divider-line"></span>
              <span className="invoice-gold-diamond">◆</span>
              <span className="invoice-divider-line"></span>
            </div>

            {/* Right Column: Official Website, Email & Phone */}
            <div className="invoice-header-col-right">
              <div className="invoice-contact-row">
                <Globe size={13} className="invoice-contact-icon" />
                <span>
                  Website:{" "}
                  <a
                    href={`https://${data.seller.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="invoice-header-contact-link"
                  >
                    {data.seller.website}
                  </a>
                </span>
              </div>

              <div className="invoice-contact-row">
                <Mail size={13} className="invoice-contact-icon" />
                <span>
                  Email:{" "}
                  <a
                    href={`mailto:${data.seller.email}`}
                    className="invoice-header-contact-link"
                  >
                    {data.seller.email}
                  </a>
                </span>
              </div>

              <div className="invoice-contact-row">
                <Phone size={13} className="invoice-contact-icon" />
                <span>Mobile: {data.seller.mobile.join(", ")}</span>
              </div>
            </div>
          </header>

          {/* ==============================================================
              2. ORDER INFORMATION GRID (4 Columns x 2 Rows with Icons)
              ============================================================== */}
          <section className="invoice-order-grid-box" aria-label="Order Information">
            {/* Row 1 */}
            <div className="invoice-order-grid-cell">
              <div className="invoice-cell-label-row">
                <FileText size={12} className="invoice-cell-icon" />
                <span className="invoice-grid-label">ORDER ID</span>
              </div>
              <span className="invoice-grid-value invoice-grid-value-bold">
                {data.orderInfo.orderId}
              </span>
            </div>

            <div className="invoice-order-grid-cell">
              <div className="invoice-cell-label-row">
                <Calendar size={12} className="invoice-cell-icon" />
                <span className="invoice-grid-label">ORDER DATE</span>
              </div>
              <span className="invoice-grid-value">{data.orderInfo.orderDate}</span>
            </div>

            <div className="invoice-order-grid-cell">
              <div className="invoice-cell-label-row">
                <FileCheck size={12} className="invoice-cell-icon" />
                <span className="invoice-grid-label">INVOICE NO.</span>
              </div>
              <span className="invoice-grid-value invoice-grid-value-bold">
                {data.orderInfo.invoiceNumber}
              </span>
            </div>

            <div className="invoice-order-grid-cell">
              <div className="invoice-cell-label-row">
                <Calendar size={12} className="invoice-cell-icon" />
                <span className="invoice-grid-label">INVOICE DATE</span>
              </div>
              <span className="invoice-grid-value">{data.orderInfo.invoiceDate}</span>
            </div>

            {/* Row 2 */}
            <div className="invoice-order-grid-cell invoice-order-grid-cell-last-row">
              <div className="invoice-cell-label-row">
                <ShieldCheck size={12} className="invoice-cell-icon" />
                <span className="invoice-grid-label">GSTIN</span>
              </div>
              <span className="invoice-grid-value invoice-grid-value-mono">
                {data.orderInfo.gstin}
              </span>
            </div>

            <div className="invoice-order-grid-cell invoice-order-grid-cell-last-row">
              <div className="invoice-cell-label-row">
                <CreditCard size={12} className="invoice-cell-icon" />
                <span className="invoice-grid-label">PAYMENT STATUS</span>
              </div>
              <div className="invoice-grid-value">
                <span className="invoice-paid-badge">
                  {data.orderInfo.paymentStatus}
                </span>
              </div>
            </div>

            <div className="invoice-order-grid-cell invoice-order-grid-cell-last-row">
              <div className="invoice-cell-label-row">
                <Wallet size={12} className="invoice-cell-icon" />
                <span className="invoice-grid-label">PAYMENT MODE</span>
              </div>
              <span className="invoice-grid-value">{data.orderInfo.paymentMode}</span>
            </div>

            <div className="invoice-order-grid-cell invoice-order-grid-cell-last-row">
              <div className="invoice-cell-label-row">
                <Truck size={12} className="invoice-cell-icon" />
                <span className="invoice-grid-label">SHIPPING MODE</span>
              </div>
              <span className="invoice-grid-value">{data.orderInfo.shippingMode}</span>
            </div>
          </section>

          {/* ==============================================================
              3. BILLING AND SHIPPING ADDRESS (Two Equal-Width Heritage Panels)
              ============================================================== */}
          <section className="invoice-address-row" aria-label="Address Details">
            {/* Left Card: Billing Address */}
            <div className="invoice-address-card">
              <div className="invoice-address-card-header">
                <User size={13} className="invoice-address-icon" />
                <span>BILLING ADDRESS</span>
              </div>
              <div className="invoice-address-content">
                <span className="invoice-address-name">{data.billingAddress.name}</span>
                <span>{data.billingAddress.line1}</span>
                <span>{data.billingAddress.line2}</span>
                <span className="invoice-address-meta">{data.billingAddress.line3}</span>
              </div>
            </div>

            {/* Right Card: Shipping Address */}
            <div className="invoice-address-card">
              <div className="invoice-address-card-header">
                <MapPin size={13} className="invoice-address-icon" />
                <span>SHIPPING ADDRESS</span>
              </div>
              <div className="invoice-address-content">
                <span className="invoice-address-name">{data.shippingAddress.name}</span>
                <span>{data.shippingAddress.line1}</span>
                <span>{data.shippingAddress.line2}</span>
                <span className="invoice-address-meta">{data.shippingAddress.line3}</span>
              </div>
            </div>
          </section>

          {/* ==============================================================
              4. PRODUCT TABLE (Deep Maroon Header + Warm Cream Rows)
              ============================================================== */}
          <section className="invoice-table-wrapper" aria-label="Purchased Items">
            <table className="invoice-table">
              <thead className="invoice-thead">
                <tr>
                  <th style={{ width: "6%" }} className="invoice-th invoice-th-center">
                    S. No.
                  </th>
                  <th style={{ width: "34%" }} className="invoice-th invoice-th-left">
                    PRODUCT
                  </th>
                  <th style={{ width: "18%" }} className="invoice-th invoice-th-left">
                    PRODUCT CODE
                  </th>
                  <th style={{ width: "6%" }} className="invoice-th invoice-th-center">
                    QTY
                  </th>
                  <th style={{ width: "14%" }} className="invoice-th invoice-th-right">
                    MRP / GROSS AMOUNT
                  </th>
                  <th style={{ width: "8%" }} className="invoice-th invoice-th-center">
                    DISCOUNT %
                  </th>
                  <th style={{ width: "6%" }} className="invoice-th invoice-th-right">
                    GST
                  </th>
                  <th style={{ width: "8%" }} className="invoice-th invoice-th-right">
                    TOTAL AMOUNT
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((item, index) => (
                  <tr key={`${item.productCode}-${index}`} className="invoice-tr">
                    <td className="invoice-td invoice-td-center">
                      {item.serialNumber || index + 1}
                    </td>
                    <td className="invoice-td invoice-td-prod-name">
                      {item.productName}
                    </td>
                    <td className="invoice-td invoice-td-code">
                      {item.productCode}
                    </td>
                    <td className="invoice-td invoice-td-center">
                      {item.quantity}
                    </td>
                    <td className="invoice-td invoice-td-right">
                      {formatCurrency(item.mrp)}
                    </td>
                    <td className="invoice-td invoice-td-center">
                      {item.discountPercent}%
                    </td>
                    <td className="invoice-td invoice-td-right">
                      {formatCurrency(item.gst)}
                    </td>
                    <td className="invoice-td invoice-td-right invoice-td-total">
                      {formatCurrency(item.totalAmount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* ==============================================================
              5. DELIVERY & TRACKING + PRICE SUMMARY (Two Columns)
              ============================================================== */}
          <section className="invoice-delivery-summary-row" aria-label="Delivery and Price Summary">
            {/* Left Column: Delivery & Tracking */}
            <div className="invoice-delivery-col">
              <div className="invoice-delivery-header">
                <Truck size={14} className="invoice-delivery-icon" />
                <h3 className="invoice-delivery-heading">DELIVERY &amp; TRACKING</h3>
              </div>
              <div className="invoice-delivery-content">
                <div className="invoice-delivery-item">
                  <span className="invoice-delivery-label">Delivery Partner:</span>
                  <span className="invoice-delivery-val">{data.shipping.deliveryPartner}</span>
                </div>
                <div className="invoice-delivery-item">
                  <span className="invoice-delivery-label">Tracking Link:</span>
                  <span className="invoice-delivery-val">
                    <a
                      href={data.shipping.trackingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="invoice-tracking-link"
                    >
                      {data.shipping.trackingUrl}
                    </a>
                  </span>
                </div>
                <div className="invoice-delivery-item" style={{ marginTop: "3px" }}>
                  <span className="invoice-delivery-label">Total Item Weight:</span>
                  <span className="invoice-delivery-val">{data.summary.totalWeight}</span>
                </div>
                <span className="invoice-weight-note">
                  {data.shipping.weightNote || "Packing Weight Extra"}
                </span>
              </div>
            </div>

            {/* Right Column: Price Summary Breakdown with Maroon Total Block */}
            <div className="invoice-summary-col">
              <div className="invoice-summary-line">
                <span className="invoice-summary-line-label">Subtotal</span>
                <span className="invoice-summary-line-val">
                  {formatCurrency(data.summary.subtotal)}
                </span>
              </div>

              <div className="invoice-summary-line">
                <span className="invoice-summary-line-label">Shipping Charge</span>
                <span className="invoice-summary-line-val">
                  {data.summary.shippingCharge === 0 ? "FREE" : formatCurrency(data.summary.shippingCharge)}
                </span>
              </div>

              <div className="invoice-summary-line">
                <span className="invoice-summary-line-label">Handling Charge</span>
                <span className="invoice-summary-line-val">
                  {data.summary.handlingCharge === 0 ? "₹0" : formatCurrency(data.summary.handlingCharge)}
                </span>
              </div>

              <div className="invoice-summary-line">
                <span className="invoice-summary-line-label">GST / Tax</span>
                <span className="invoice-summary-line-val">
                  {formatCurrency(data.summary.gst)}
                </span>
              </div>

              {/* High-Impact Total Price Highlight Block */}
              <div className="invoice-summary-total-banner">
                <span className="invoice-total-banner-label">TOTAL PRICE</span>
                <span className="invoice-total-banner-val">
                  {formatCurrency(data.summary.totalPrice)}
                </span>
              </div>

              <span className="invoice-currency-disclaimer">
                All values are in {data.summary.currency || "INR"}
              </span>
            </div>
          </section>

          {/* ==============================================================
              6. BOTTOM BUSINESS INFORMATION (Three Columns with Icons)
              ============================================================== */}
          <section className="invoice-bottom-business-box" aria-label="Seller and Legal Information">
            {/* Column 1: Seller Registered & Contact Address */}
            <div className="invoice-business-col">
              <div className="invoice-business-header-row">
                <MapPin size={12} className="invoice-business-icon" />
                <h4 className="invoice-business-subheading">SELLER REGISTERED ADDRESS</h4>
              </div>
              <p className="invoice-business-text">
                {data.seller.registeredAddress.join("\n")}
              </p>

              <div className="invoice-business-header-row" style={{ marginTop: "6px" }}>
                <PhoneCall size={12} className="invoice-business-icon" />
                <h4 className="invoice-business-subheading">CONTACT ADDRESS</h4>
              </div>
              <p className="invoice-business-text" style={{ whiteSpace: "pre-line" }}>
                {data.seller.contactAddress.join("\n")}
              </p>
              <div className="invoice-business-meta">
                Mobile: {data.seller.mobile.join(", ")}
              </div>
            </div>

            {/* Column 2: Return & Declaration */}
            <div className="invoice-business-col">
              <div className="invoice-business-header-row">
                <Info size={12} className="invoice-business-icon" />
                <h4 className="invoice-business-subheading">RETURN &amp; DECLARATION</h4>
              </div>
              <p className="invoice-business-text">
                In case of damaged or wrong product, please contact Saraswatam Publication within 3 days after delivery.
              </p>
              <p className="invoice-business-text" style={{ marginTop: "6px" }}>
                The goods sold are intended for end-user consumption and not for resale.
              </p>
            </div>

            {/* Column 3: Authorized Signatory */}
            <div className="invoice-business-col invoice-signatory-col" style={{ borderRight: "none" }}>
              <div className="invoice-signatory-top">
                <div className="invoice-signatory-company">
                  <PenTool size={11} className="invoice-signatory-icon" />
                  <span>For Saraswatam Publication</span>
                </div>
                <div className="invoice-signatory-space"></div>
                <p className="invoice-signatory-title">Authorized Signatory</p>
              </div>
              <p className="invoice-signatory-note">
                This is Computer-generated invoice; signature not required.
              </p>
            </div>
          </section>

          {/* ==============================================================
              7. FOOTER (Deep Maroon Branded Strip with Ornaments)
              ============================================================== */}
          <footer className="invoice-maroon-footer">
            {/* Left Column: Saraswatam White/Gold Logo */}
            <div className="invoice-footer-left">
              <img
                src="/img/logo/saraswatam-white-transparent.png"
                alt="Saraswatam Publication"
                className="invoice-footer-logo-img"
              />
            </div>

            {/* Vertical Divider 1 */}
            <div className="invoice-footer-vdivider" aria-hidden="true">
              <span>◆</span>
            </div>

            {/* Center Column: Official Website */}
            <div className="invoice-footer-center">
              <Globe size={13} className="invoice-footer-icon" />
              <a
                href={`https://${data.seller.website}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {data.seller.website}
              </a>
            </div>

            {/* Vertical Divider 2 */}
            <div className="invoice-footer-vdivider" aria-hidden="true">
              <span>◆</span>
            </div>

            {/* Right Column: Email and Mobile */}
            <div className="invoice-footer-right">
              <div className="invoice-footer-contact-item">
                <Mail size={12} className="invoice-footer-icon" />
                <span>
                  Email: <a href={`mailto:${data.seller.email}`}>{data.seller.email}</a>
                </span>
              </div>
              <div className="invoice-footer-contact-item">
                <Phone size={12} className="invoice-footer-icon" />
                <span>Mobile: {data.seller.mobile.join(" / ")}</span>
              </div>
            </div>
          </footer>
        </article>
      </main>
    </div>
  );
}

export default function InvoiceClient(props: InvoiceClientProps) {
  return (
    <Suspense
      fallback={
        <div style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
          Loading Tax Invoice...
        </div>
      }
    >
      <InvoiceContent {...props} />
    </Suspense>
  );
}
