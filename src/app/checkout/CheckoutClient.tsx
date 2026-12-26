"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  QrCode,
  Building2,
  RotateCcw,
  ShoppingBag,
  AlertCircle,
  Tag,
  Loader2,
} from "lucide-react";
import styles from "./Checkout.module.css";

interface CartItem {
  id: string;
  name: string;
  category: string;
  qty: number;
  price: number;
  image: string;
}

const DEFAULT_CART_ITEMS: CartItem[] = [
  {
    id: "c1",
    name: "Ramayana Sandarbha",
    category: "Vedic Epic Analysis • Hardcover",
    qty: 1,
    price: 320,
    image: "/img/book/01.png",
  },
  {
    id: "c2",
    name: "Sanskrit Vyakaran",
    category: "Grammar & Syntax Guide",
    qty: 1,
    price: 450,
    image: "/img/book/books01.png",
  },
];

const STATES_LIST = [
  "Select State",
  "Andhra Pradesh",
  "Delhi / NCR",
  "Gujarat",
  "Karnataka",
  "Maharashtra",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Uttar Pradesh",
  "West Bengal",
];

export default function CheckoutClient() {
  // Billing Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
    country: "India",
    streetAddress: "",
    apartment: "",
    city: "",
    state: "Delhi / NCR",
    zipCode: "",
    phone: "",
    email: "",
    saveInfo: false,
    shipDifferent: false,
    orderNotes: "",
    agreeTerms: false,
  });

  // Secondary Shipping Form State
  const [shippingData, setShippingData] = useState({
    firstName: "",
    lastName: "",
    country: "India",
    streetAddress: "",
    city: "",
    state: "Delhi / NCR",
    zipCode: "",
  });

  // Errors State
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Coupon & Order State
  const [couponCode, setCouponCode] = useState("SATYA_UTSAV");
  const [appliedDiscount, setAppliedDiscount] = useState(50);
  const [couponApplied, setCouponApplied] = useState(true);
  const [shippingMethod, setShippingMethod] = useState<"standard" | "priority" | "free">("standard");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "bank">("upi");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState<{
    orderId: string;
    date: string;
    total: number;
  } | null>(null);

  // Synchronize jQuery niceSelect with React state
  useEffect(() => {
    const handleCountryChange = (e: Event) => {
      const val = (e.target as HTMLSelectElement).value;
      if (val) setFormData((prev) => ({ ...prev, country: val }));
    };

    const handleStateChange = (e: Event) => {
      const val = (e.target as HTMLSelectElement).value;
      if (val) setFormData((prev) => ({ ...prev, state: val }));
    };

    const countryEl = document.getElementById("checkout-country");
    const stateEl = document.getElementById("checkout-state");

    if (countryEl) countryEl.addEventListener("change", handleCountryChange);
    if (stateEl) stateEl.addEventListener("change", handleStateChange);

    if (typeof window !== "undefined" && (window as any).$) {
      const $ = (window as any).$;
      $("#checkout-country").on("change", handleCountryChange);
      $("#checkout-state").on("change", handleStateChange);
    }

    return () => {
      if (countryEl) countryEl.removeEventListener("change", handleCountryChange);
      if (stateEl) stateEl.removeEventListener("change", handleStateChange);
      if (typeof window !== "undefined" && (window as any).$) {
        const $ = (window as any).$;
        $("#checkout-country").off("change", handleCountryChange);
        $("#checkout-state").off("change", handleStateChange);
      }
    };
  }, []);

  // Dynamic Financial Calculations
  const subtotal = DEFAULT_CART_ITEMS.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shippingFee = shippingMethod === "priority" ? 100 : shippingMethod === "standard" ? 50 : 0;
  const totalAmount = Math.max(0, subtotal - (couponApplied ? appliedDiscount : 0) + shippingFee);

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === "SATYA_UTSAV" || couponCode.trim().toUpperCase() === "SARWATAM50") {
      setAppliedDiscount(50);
      setCouponApplied(true);
      alert("Coupon 'SATYA_UTSAV' applied! Saved ₹50");
    } else if (couponCode.trim() !== "") {
      alert("Invalid coupon code. Try 'SATYA_UTSAV'");
    }
  };

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!formData.firstName.trim()) errs.firstName = "First name is required.";
    if (!formData.lastName.trim()) errs.lastName = "Last name is required.";
    if (!formData.streetAddress.trim()) errs.streetAddress = "Street address is required.";
    if (!formData.city.trim()) errs.city = "Town / City is required.";
    if (!formData.zipCode.trim()) errs.zipCode = "PIN / ZIP code is required.";
    if (!formData.phone.trim()) errs.phone = "Phone number is required.";
    else if (!/^\+?\d{10,12}$/.test(formData.phone.replace(/[\s-]/g, ""))) {
      errs.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!formData.email.trim()) errs.email = "Email address is required.";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.agreeTerms) {
      errs.agreeTerms = "You must agree to the Terms & Conditions to proceed.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      // Scroll to first error
      window.scrollTo({ top: 200, behavior: "smooth" });
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderPlaced({
        orderId: "#SW" + Math.floor(10000000 + Math.random() * 90000000),
        date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
        total: totalAmount,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1200);
  };

  if (orderPlaced) {
    return (
      <div className={styles.pageWrapper}>
        <div className={styles.container}>
          <div className={styles.successCard}>
            <div className={styles.successIconCircle}>
              <CheckCircle2 size={48} />
            </div>
            <h1 className={styles.successTitle}>Order Placed Successfully 🎉</h1>
            <p className={styles.successSub}>
              Thank you for your purchase! We have sent an email confirmation with your invoice and tracking details.
            </p>

            <div className={styles.successSummaryBox}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Order Reference:</span>
                <strong style={{ color: "#0f172a" }}>{orderPlaced.orderId}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Date:</span>
                <span>{orderPlaced.date}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Payment Method:</span>
                <span style={{ fontWeight: 700 }}>
                  {paymentMethod === "upi" ? "UPI / ONLINE PAYMENT" : "DIRECT BANK TRANSFER"}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "8px", borderTop: "1px solid #e2e8f0", fontWeight: 800 }}>
                <span>Total Amount Paid:</span>
                <span style={{ color: "#de9443", fontSize: "16px" }}>₹{orderPlaced.total}</span>
              </div>
            </div>

            <div className={styles.successActionRow}>
              <Link href="/account/purchase-history" className={styles.btnPlaceOrder} style={{ width: "auto", padding: "12px 24px" }}>
                View My Orders <ArrowRight size={16} />
              </Link>
              <Link
                href="/bookstore"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 24px",
                  borderRadius: "14px",
                  border: "1px solid #cbd5e1",
                  background: "#ffffff",
                  color: "#0f172a",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                <ShoppingBag size={16} /> Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      {/* Breadcrumb Section */}
      <div className={styles.breadcrumbSection}>
        <div className={styles.breadcrumbContainer}>
          <nav className={styles.breadcrumbNav} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} />
            <Link href="/cart">Cart</Link>
            <ChevronRight size={14} />
            <span>Checkout</span>
          </nav>
        </div>
      </div>

      <div className={styles.container}>
        {/* Page Header */}
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.title}>Secure Checkout</h1>
            <p className={styles.subtitle}>
              Complete your details and choose your preferred payment method.
            </p>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder} noValidate>
          <div className={styles.checkoutGrid}>
            {/* LEFT COLUMN: Billing Details & Notes */}
            <div>
              {/* Billing Details Card */}
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2 className={styles.cardTitle}>
                    <span className={styles.cardTitleNumber}>1</span> Billing Details
                  </h2>
                </div>

                {/* First Name & Last Name */}
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      First Name <span className={styles.required}>*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Enter first name"
                      className={`${styles.input} ${errors.firstName ? styles.inputError : ""}`}
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    />
                    {errors.firstName && <span className={styles.errorText}>{errors.firstName}</span>}
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      Last Name <span className={styles.required}>*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Enter last name"
                      className={`${styles.input} ${errors.lastName ? styles.inputError : ""}`}
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    />
                    {errors.lastName && <span className={styles.errorText}>{errors.lastName}</span>}
                  </div>
                </div>

                {/* Company Name */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>Company Name (Optional)</label>
                  <input
                    type="text"
                    placeholder="Enter company name"
                    className={styles.input}
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  />
                </div>

                {/* Country */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Country <span className={styles.required}>*</span>
                  </label>
                  <select
                    id="checkout-country"
                    className={styles.select}
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  >
                    <option value="India">India</option>
                    <option value="Nepal">Nepal</option>
                    <option value="Sri Lanka">Sri Lanka</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                  </select>
                </div>

                {/* Street Address */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Street Address <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="House Number and Street Name"
                    className={`${styles.input} ${errors.streetAddress ? styles.inputError : ""}`}
                    value={formData.streetAddress}
                    onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })}
                  />
                  {errors.streetAddress && <span className={styles.errorText}>{errors.streetAddress}</span>}
                </div>

                {/* Apartment */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>Apartment, Suite, Unit, etc. (Optional)</label>
                  <input
                    type="text"
                    placeholder="Apartment, suite, unit, etc."
                    className={styles.input}
                    value={formData.apartment}
                    onChange={(e) => setFormData({ ...formData, apartment: e.target.value })}
                  />
                </div>

                {/* Town / City */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Town / City <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter town/city"
                    className={`${styles.input} ${errors.city ? styles.inputError : ""}`}
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                  {errors.city && <span className={styles.errorText}>{errors.city}</span>}
                </div>

                {/* State & PIN Code */}
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      State <span className={styles.required}>*</span>
                    </label>
                    <select
                      id="checkout-state"
                      className={styles.select}
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    >
                      {STATES_LIST.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      PIN / ZIP Code <span className={styles.required}>*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Enter PIN code"
                      className={`${styles.input} ${errors.zipCode ? styles.inputError : ""}`}
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                    />
                    {errors.zipCode && <span className={styles.errorText}>{errors.zipCode}</span>}
                  </div>
                </div>

                {/* Phone & Email */}
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      Phone <span className={styles.required}>*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                    {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      Email Address <span className={styles.required}>*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="Enter email address"
                      className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                    {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                  </div>
                </div>
              </div>

              {/* Account / Order Options */}
              <div className={styles.card}>
                <label className={styles.checkboxGroup}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.saveInfo}
                    onChange={(e) => setFormData({ ...formData, saveInfo: e.target.checked })}
                  />
                  Save this information for my next purchase
                </label>

                <div style={{ margin: "12px 0", borderBottom: "1px solid #f1f5f9" }} />

                <label className={styles.checkboxGroup}>
                  <input
                    type="checkbox"
                    className={styles.checkbox}
                    checked={formData.shipDifferent}
                    onChange={(e) => setFormData({ ...formData, shipDifferent: e.target.checked })}
                  />
                  Ship to a Different Address?
                </label>

                {/* Dynamic Shipping Address Fields */}
                {formData.shipDifferent && (
                  <div style={{ marginTop: "20px", paddingTop: "16px", borderTop: "1px dashed #e2e8f0" }}>
                    <h4 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "16px", color: "#0f172a" }}>
                      Alternative Shipping Address
                    </h4>
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Recipient First Name</label>
                        <input
                          type="text"
                          placeholder="First name"
                          className={styles.input}
                          value={shippingData.firstName}
                          onChange={(e) => setShippingData({ ...shippingData, firstName: e.target.value })}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label className={styles.label}>Recipient Last Name</label>
                        <input
                          type="text"
                          placeholder="Last name"
                          className={styles.input}
                          value={shippingData.lastName}
                          onChange={(e) => setShippingData({ ...shippingData, lastName: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Delivery Street Address</label>
                      <input
                        type="text"
                        placeholder="Street address"
                        className={styles.input}
                        value={shippingData.streetAddress}
                        onChange={(e) => setShippingData({ ...shippingData, streetAddress: e.target.value })}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Order Notes Card */}
              <div className={styles.card}>
                <div className={styles.formGroup} style={{ marginBottom: 0 }}>
                  <label className={styles.label}>Order Notes (Optional)</label>
                  <textarea
                    placeholder="Notes about your order, e.g. special instructions for delivery or packaging."
                    className={styles.textarea}
                    value={formData.orderNotes}
                    onChange={(e) => setFormData({ ...formData, orderNotes: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Sticky Order Summary & Payment */}
            <div className={styles.stickySidebar}>
              {/* Your Order Card */}
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2 className={styles.cardTitle}>Your Order</h2>
                  <span className={styles.itemCountBadge}>
                    {DEFAULT_CART_ITEMS.length} Items
                  </span>
                </div>

                {/* Product Items */}
                <div className={styles.productList}>
                  {DEFAULT_CART_ITEMS.map((item) => (
                    <div key={item.id} className={styles.productRow}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className={styles.productThumb}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/img/book/01.png";
                        }}
                      />
                      <div className={styles.productMeta}>
                        <h4 className={styles.productTitle}>{item.name}</h4>
                        <span className={styles.productSub}>{item.category} • Qty: {item.qty}</span>
                      </div>
                      <span className={styles.productPrice}>₹{item.price * item.qty}</span>
                    </div>
                  ))}
                </div>

                {/* Coupon Code */}
                <div className={styles.couponBox}>
                  <input
                    type="text"
                    placeholder="HAVE A COUPON?"
                    className={styles.couponInput}
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                  <button type="button" onClick={handleApplyCoupon} className={styles.couponBtn}>
                    Apply
                  </button>
                </div>

                {/* Shipping Method Selector */}
                <div style={{ marginBottom: "20px" }}>
                  <label className={styles.label} style={{ display: "block", marginBottom: "8px" }}>
                    Shipping Method
                  </label>
                  <div className={styles.shippingOptions}>
                    <div
                      className={`${styles.shippingCard} ${
                        shippingMethod === "standard" ? styles.shippingCardActive : ""
                      }`}
                      onClick={() => setShippingMethod("standard")}
                    >
                      <div className={styles.shippingLeft}>
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingMethod === "standard"}
                          onChange={() => setShippingMethod("standard")}
                        />
                        <span>Standard Delivery</span>
                      </div>
                      <span className={styles.shippingPrice}>₹50</span>
                    </div>

                    <div
                      className={`${styles.shippingCard} ${
                        shippingMethod === "priority" ? styles.shippingCardActive : ""
                      }`}
                      onClick={() => setShippingMethod("priority")}
                    >
                      <div className={styles.shippingLeft}>
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingMethod === "priority"}
                          onChange={() => setShippingMethod("priority")}
                        />
                        <span>Express Priority Delivery</span>
                      </div>
                      <span className={styles.shippingPrice}>₹100</span>
                    </div>

                    <div
                      className={`${styles.shippingCard} ${
                        shippingMethod === "free" ? styles.shippingCardActive : ""
                      }`}
                      onClick={() => setShippingMethod("free")}
                    >
                      <div className={styles.shippingLeft}>
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingMethod === "free"}
                          onChange={() => setShippingMethod("free")}
                        />
                        <span>Free Shipping (Vedic Promo)</span>
                      </div>
                      <span className={styles.shippingPrice} style={{ color: "#16a34a" }}>FREE</span>
                    </div>
                  </div>
                </div>

                {/* Financial Summary */}
                <div className={styles.summaryBlock}>
                  <div className={styles.summaryRow}>
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {couponApplied && (
                    <div className={styles.summaryRow} style={{ color: "#16a34a" }}>
                      <span>Coupon Discount (SATYA_UTSAV)</span>
                      <span>-₹{appliedDiscount}</span>
                    </div>
                  )}
                  <div className={styles.summaryRow}>
                    <span>Shipping</span>
                    <span>{shippingFee === 0 ? "FREE" : `₹${shippingFee}`}</span>
                  </div>
                  <div className={styles.summaryTotal}>
                    <span>Total Amount</span>
                    <span className={styles.totalPriceAmount}>₹{totalAmount}</span>
                  </div>
                </div>
              </div>

              {/* Payment Method Card */}
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2 className={styles.cardTitle}>Payment Method</h2>
                </div>

                <div className={styles.paymentOptions}>
                  {/* UPI / Online Payment */}
                  <div
                    className={`${styles.paymentOptionCard} ${
                      paymentMethod === "upi" ? styles.paymentOptionActive : ""
                    }`}
                    onClick={() => setPaymentMethod("upi")}
                  >
                    <div className={styles.paymentHeader}>
                      <div className={styles.paymentLeft}>
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === "upi"}
                          onChange={() => setPaymentMethod("upi")}
                        />
                        <span>UPI / Online Payment</span>
                      </div>
                      <QrCode size={18} color="#de9443" />
                    </div>

                    {paymentMethod === "upi" && (
                      <div className={styles.paymentBody}>
                        <p style={{ margin: "0 0 10px 0" }}>
                          Instant payment via GPay, PhonePe, Paytm, or BHIM UPI.
                        </p>
                        <div className={styles.upiGrid}>
                          <div className={styles.upiPill}>GPay</div>
                          <div className={styles.upiPill}>PhonePe</div>
                          <div className={styles.upiPill}>Paytm</div>
                          <div className={styles.upiPill}>BHIM</div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Direct Bank Transfer */}
                  <div
                    className={`${styles.paymentOptionCard} ${
                      paymentMethod === "bank" ? styles.paymentOptionActive : ""
                    }`}
                    onClick={() => setPaymentMethod("bank")}
                  >
                    <div className={styles.paymentHeader}>
                      <div className={styles.paymentLeft}>
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === "bank"}
                          onChange={() => setPaymentMethod("bank")}
                        />
                        <span>Direct Bank Transfer</span>
                      </div>
                      <Building2 size={18} color="#64748b" />
                    </div>

                    {paymentMethod === "bank" && (
                      <div className={styles.paymentBody}>
                        <p style={{ margin: 0 }}>
                          Make your payment directly into our bank account.
                        </p>
                        <div style={{ marginTop: "8px", background: "#f8fafc", padding: "10px", borderRadius: "8px", fontSize: "12px" }}>
                          <strong>Bank:</strong> HDFC Bank<br />
                          <strong>Account:</strong> Saraswatam Edu Private Limited<br />
                          <strong>A/C No:</strong> 50200088997766<br />
                          <strong>IFSC:</strong> HDFC0001234
                        </div>
                      </div>
                    )}
                  </div>

                </div>

                {/* Terms and Conditions Checkbox */}
                <div style={{ marginTop: "16px" }}>
                  <label className={styles.checkboxGroup} style={{ fontSize: "13px", alignItems: "flex-start" }}>
                    <input
                      type="checkbox"
                      className={styles.checkbox}
                      style={{ marginTop: "2px" }}
                      checked={formData.agreeTerms}
                      onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                    />
                    <span>
                      I have read and agree to the website{" "}
                      <Link href="/terms-and-conditions" target="_blank" style={{ color: "#de9443", textDecoration: "underline" }}>
                        Terms & Conditions
                      </Link>{" "}
                      and Privacy Policy <span className={styles.required}>*</span>
                    </span>
                  </label>
                  {errors.agreeTerms && (
                    <div style={{ color: "#e53e3e", fontSize: "12px", fontWeight: 600, marginTop: "4px" }}>
                      {errors.agreeTerms}
                    </div>
                  )}
                </div>

                {/* Place Order CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={styles.btnPlaceOrder}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="spin-icon" style={{ animation: "spin 1s linear infinite" }} />
                      Processing Order...
                    </>
                  ) : (
                    <>
                      Place Order <ArrowRight size={18} />
                    </>
                  )}
                </button>

                {/* Trust Footer */}
                <div className={styles.trustFooter}>
                  <span>🔒 Secure Payment</span>
                  <span>✓ Safe Checkout</span>
                  <span>↩ Easy Support</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
