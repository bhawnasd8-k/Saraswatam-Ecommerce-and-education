"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  QrCode,
  Building2,
  ShoppingBag,
  Loader2,
  Download,
  BookOpen,
} from "lucide-react";
import styles from "./Checkout.module.css";

export interface EbookCartItem {
  id: string;
  name: string;
  category: string;
  qty: number;
  price: number;
  image: string;
}

const ALL_EBOOKS_CATALOG: Record<string, EbookCartItem> = {
  "1": {
    id: "ebook-1",
    name: "Competitive Exam Master Guide",
    category: "Competitive Exams • Digital E-Book",
    qty: 1,
    price: 199,
    image: "/img/book/01.png",
  },
  "2": {
    id: "ebook-2",
    name: "General Knowledge & Current Affairs",
    category: "General Knowledge • Digital E-Book",
    qty: 1,
    price: 149,
    image: "/img/book/books01.png",
  },
  "3": {
    id: "ebook-3",
    name: "Mathematics Practice E-Book",
    category: "Mathematics • Digital E-Book",
    qty: 1,
    price: 129,
    image: "/img/book/03.png",
  },
  "4": {
    id: "ebook-4",
    name: "Reasoning Practice Guide",
    category: "Reasoning • Digital E-Book",
    qty: 1,
    price: 149,
    image: "/img/book/04.png",
  },
  "5": {
    id: "ebook-5",
    name: "English Preparation Guide",
    category: "English • Digital E-Book",
    qty: 1,
    price: 99,
    image: "/img/book/05.png",
  },
  "6": {
    id: "ebook-6",
    name: "Previous Year Questions Bank",
    category: "Competitive Exams • Digital E-Book",
    qty: 1,
    price: 179,
    image: "/img/book/06.png",
  },
  "7": {
    id: "ebook-7",
    name: "Science & Technology Explorer",
    category: "Science • Digital E-Book",
    qty: 1,
    price: 169,
    image: "/img/book/07.png",
  },
  "8": {
    id: "ebook-8",
    name: "Indian Polity & Constitution",
    category: "Competitive Exams • Digital E-Book",
    qty: 1,
    price: 189,
    image: "/img/book/08.png",
  },
};

const DEFAULT_EBOOK_ITEMS: EbookCartItem[] = [
  ALL_EBOOKS_CATALOG["1"],
  ALL_EBOOKS_CATALOG["2"],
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

export default function EbookCheckoutClient() {
  const searchParams = useSearchParams();

  // Cart State (Initialized with actual E-Books)
  const [cartItems, setCartItems] = useState<EbookCartItem[]>(DEFAULT_EBOOK_ITEMS);

  // Billing Form State (No saveInfo, no shipDifferent)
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
    orderNotes: "",
    agreeTerms: false,
  });

  // Errors State
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Coupon & Order State
  const [couponCode, setCouponCode] = useState("SATYA_UTSAV");
  const [appliedDiscount, setAppliedDiscount] = useState(50);
  const [couponApplied, setCouponApplied] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "bank">("upi");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState<{
    orderId: string;
    date: string;
    total: number;
  } | null>(null);

  // Load specific E-Book from URL parameter or localStorage if present
  useEffect(() => {
    // 1. Check query parameters e.g. ?ebook=1 or ?id=ebook-3
    const ebookParam = searchParams.get("ebook") || searchParams.get("id");
    if (ebookParam) {
      const cleanKey = ebookParam.replace(/^ebook-/, "");
      const matched =
        ALL_EBOOKS_CATALOG[cleanKey] ||
        Object.values(ALL_EBOOKS_CATALOG).find(
          (b) => b.id.toLowerCase() === ebookParam.toLowerCase() || b.id === `ebook-${cleanKey}`
        );
      if (matched) {
        setCartItems([matched]);
        return;
      }
    }

    // 2. Check localStorage for ebook cart
    try {
      const stored = localStorage.getItem("ebookCart") || localStorage.getItem("ebook_cart");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const validated = parsed.map((item: any, idx: number) => ({
            id: item.id || `custom-eb-${idx}`,
            name: item.title || item.name || "Saraswatam E-Book",
            category: item.category || "Digital E-Book",
            qty: typeof item.qty === "number" && item.qty > 0 ? item.qty : typeof item.quantity === "number" ? item.quantity : 1,
            price: typeof item.price === "number" ? item.price : 149,
            image: item.image || "/img/book/01.png",
          }));
          setCartItems(validated);
        }
      }
    } catch {
      // Keep default actual e-books if storage parse fails
    }
  }, [searchParams]);

  // Mount tracking to prevent hydration mismatch from third-party jQuery DOM mutations
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Synchronize jQuery niceSelect with React state
  useEffect(() => {
    if (!mounted) return;

    const handleCountryChange = (e: Event) => {
      const val = (e.target as HTMLSelectElement).value;
      if (val) setFormData((prev) => ({ ...prev, country: val }));
    };

    const handleStateChange = (e: Event) => {
      const val = (e.target as HTMLSelectElement).value;
      if (val) setFormData((prev) => ({ ...prev, state: val }));
    };

    const countryEl = document.getElementById("ebook-checkout-country");
    const stateEl = document.getElementById("ebook-checkout-state");

    if (countryEl) countryEl.addEventListener("change", handleCountryChange);
    if (stateEl) stateEl.addEventListener("change", handleStateChange);

    if (typeof window !== "undefined" && (window as any).$) {
      const $ = (window as any).$;
      try {
        if ($.fn.niceSelect) {
          $("#ebook-checkout-country").niceSelect();
          $("#ebook-checkout-state").niceSelect();
        }
      } catch {
        // ignore
      }
      $("#ebook-checkout-country").on("change", handleCountryChange);
      $("#ebook-checkout-state").on("change", handleStateChange);
    }

    return () => {
      if (countryEl) countryEl.removeEventListener("change", handleCountryChange);
      if (stateEl) stateEl.removeEventListener("change", handleStateChange);
      if (typeof window !== "undefined" && (window as any).$) {
        const $ = (window as any).$;
        $("#ebook-checkout-country").off("change", handleCountryChange);
        $("#ebook-checkout-state").off("change", handleStateChange);
      }
    };
  }, [mounted]);

  // E-Book Dynamic Financial Calculations (ZERO Shipping charges for digital e-books)
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = couponApplied ? Math.min(appliedDiscount, subtotal) : 0;
  const totalAmount = Math.max(0, subtotal - discount);

  const handleApplyCoupon = () => {
    const cleanCode = couponCode.trim().toUpperCase();
    if (cleanCode === "SATYA_UTSAV" || cleanCode === "SARWATAM50") {
      setAppliedDiscount(50);
      setCouponApplied(true);
      alert("Coupon 'SATYA_UTSAV' applied! Saved ₹50");
    } else if (cleanCode === "EBOOK20") {
      const disc = Math.round(subtotal * 0.2);
      setAppliedDiscount(disc);
      setCouponApplied(true);
      alert(`Coupon 'EBOOK20' applied! Saved ₹${disc}`);
    } else if (cleanCode !== "") {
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
      window.scrollTo({ top: 200, behavior: "smooth" });
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setOrderPlaced({
        orderId: "#SW-EB" + Math.floor(100000 + Math.random() * 900000),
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
            <h1 className={styles.successTitle}>E-Book Order Placed Successfully 🎉</h1>
            <p className={styles.successSub}>
              Thank you for your purchase! Your invoice has been generated and your e-books are now available for instant digital reading and download in your account library.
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
                <span>Delivery:</span>
                <span style={{ fontWeight: 700, color: "#16a34a" }}>Instant Digital Download (No Shipping)</span>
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
              <Link href="/account/library" className={styles.btnPlaceOrder} style={{ width: "auto", padding: "12px 24px" }}>
                <BookOpen size={16} /> Access My Library
              </Link>
              <Link href="/account/purchase-history" className={styles.btnPlaceOrder} style={{ width: "auto", padding: "12px 24px", background: "#0f172a" }}>
                <Download size={16} /> View Orders & Invoices
              </Link>
              <Link
                href="/ebooks"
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
                <ShoppingBag size={16} /> Browse More E-Books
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
            <Link href="/ebooks">E-Books</Link>
            <ChevronRight size={14} />
            <span>E-Book Checkout</span>
          </nav>
        </div>
      </div>

      <div className={styles.container}>
        {/* Page Header */}
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.title}>Secure E-Book Checkout</h1>
            <p className={styles.subtitle}>
              Complete your details and choose your preferred payment method for instant digital access.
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
                <div className={styles.formGroup} suppressHydrationWarning>
                  <label className={styles.label}>
                    Country <span className={styles.required}>*</span>
                  </label>
                  {!mounted ? (
                    <div className={styles.select} style={{ display: "flex", alignItems: "center" }}>
                      {formData.country}
                    </div>
                  ) : (
                    <select
                      id="ebook-checkout-country"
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
                  )}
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
                  <div className={styles.formGroup} suppressHydrationWarning>
                    <label className={styles.label}>
                      State <span className={styles.required}>*</span>
                    </label>
                    {!mounted ? (
                      <div className={styles.select} style={{ display: "flex", alignItems: "center" }}>
                        {formData.state}
                      </div>
                    ) : (
                      <select
                        id="ebook-checkout-state"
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
                    )}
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

              {/* Order Notes Card (No Save Info, No Ship Different) */}
              <div className={styles.card}>
                <div className={styles.formGroup} style={{ marginBottom: 0 }}>
                  <label className={styles.label}>Order Notes (Optional)</label>
                  <textarea
                    placeholder="Notes about your order, e.g. email preferences or special digital access instructions."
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
                    {cartItems.length} {cartItems.length === 1 ? "E-Book" : "E-Books"}
                  </span>
                </div>

                {/* Product Items */}
                <div className={styles.productList}>
                  {cartItems.map((item) => (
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

                {/* Financial Summary (No Shipping Charges) */}
                <div className={styles.summaryBlock}>
                  <div className={styles.summaryRow}>
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {couponApplied && (
                    <div className={styles.summaryRow} style={{ color: "#16a34a" }}>
                      <span>Coupon Discount ({couponCode || "APPLIED"})</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}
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
                  <span>✓ Instant Digital Access</span>
                  <span>↩ 24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
