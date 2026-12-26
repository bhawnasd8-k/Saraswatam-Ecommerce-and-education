"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  Tag,
  Truck,
  Sparkles,
  Star,
  Heart,
  CheckCircle2,
} from "lucide-react";
import styles from "./CartPage.module.css";

interface CartItem {
  id: number;
  title: string;
  category: string;
  price: number;
  originalPrice: number;
  quantity: number;
  image: string;
}

const INITIAL_CART_ITEMS: CartItem[] = [
  {
    id: 101,
    title: "Ramayana Sandarbhika",
    category: "Spiritual Literature",
    price: 320,
    originalPrice: 420,
    quantity: 1,
    image: "/img/book/01.png",
  },
  {
    id: 102,
    title: "Sanskrit Vyakaran",
    category: "Grammar & Linguistics",
    price: 450,
    originalPrice: 550,
    quantity: 1,
    image: "/img/book/books01.png",
  },
];

const RECOMMENDED_PRODUCTS = [
  {
    id: 201,
    title: "Balmanoranjini Sanskritgitika",
    category: "Bal Sahitya",
    price: 499,
    oldPrice: 699,
    rating: 4.8,
    image: "/img/book/childs.png",
  },
  {
    id: 202,
    title: "Ayurveda Darshan",
    category: "Ayurveda",
    price: 599,
    oldPrice: 799,
    rating: 5.0,
    image: "/img/book/ram.png",
  },
  {
    id: 203,
    title: "Bhagavad Gita As It Is",
    category: "Spiritual",
    price: 299,
    oldPrice: 399,
    rating: 4.7,
    image: "/img/book/04.png",
  },
  {
    id: 204,
    title: "Sahastra Yog Prakash",
    category: "Ayurveda",
    price: 399,
    oldPrice: 550,
    rating: 4.5,
    image: "/img/book/books01.png",
  },
];

export default function CartPageClient() {
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [wishlist, setWishlist] = useState<number[]>([]);

  // Quantity controls
  const handleIncrease = (id: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrease = (id: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const handleRemove = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Add recommended product to cart
  const handleAddToCart = (product: (typeof RECOMMENDED_PRODUCTS)[0]) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          category: product.category,
          price: product.price,
          originalPrice: product.oldPrice,
          quantity: 1,
          image: product.image,
        },
      ];
    });
  };

  const toggleWishlist = (id: number) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Coupon handling
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError("");

    if (!couponCode.trim()) {
      setCouponError("Please enter a valid coupon code.");
      return;
    }

    const cleanCode = couponCode.trim().toUpperCase();
    if (cleanCode === "EXTRA10" || cleanCode === "DISCOUNT50" || cleanCode === "SARWATAM") {
      setAppliedCoupon(cleanCode);
      setDiscountAmount(50);
      setCouponCode("");
    } else {
      setCouponError("Invalid coupon code. Try 'EXTRA10'");
    }
  };

  // Dynamic calculations
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const totalItemCount = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  const FREE_SHIPPING_THRESHOLD = 1000;
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 50;
  const amountNeededForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const progressPercentage = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.contentContainer}>
        {/* Breadcrumb Navigation */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/" className={styles.breadcrumbLink}>
            Home
          </Link>
          <span className={styles.breadcrumbSeparator}>/</span>
          <span className={styles.breadcrumbActive}>Cart</span>
        </nav>

        {/* Page Heading Row */}
        <div className={styles.headerRow}>
          <div className={styles.headingGroup}>
            <h1 className={styles.mainHeading}>Shopping Cart</h1>
            {cartItems.length > 0 && (
              <span className={styles.itemBadge}>
                {totalItemCount} {totalItemCount === 1 ? "Item" : "Items"}
              </span>
            )}
          </div>
        </div>

        {cartItems.length > 0 ? (
          /* Main 2-Column Layout */
          <div className={styles.mainGrid}>
            {/* LEFT COLUMN: Cart Items & Coupon */}
            <div className={styles.leftColumn}>
              {/* Desktop Table View */}
              <div className={styles.tableCard}>
                <table className={styles.desktopTable}>
                  <thead>
                    <tr>
                      <th style={{ width: "42%" }}>Product</th>
                      <th style={{ width: "16%" }}>Price</th>
                      <th style={{ width: "22%" }}>Quantity</th>
                      <th style={{ width: "12%" }}>Total</th>
                      <th style={{ width: "8%", textAlign: "center" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className={styles.productCell}>
                            <div className={styles.productThumb}>
                              <img src={item.image} alt={item.title} />
                            </div>
                            <div className={styles.productDetails}>
                              <span className={styles.productCategory}>
                                {item.category}
                              </span>
                              <span className={styles.productTitle}>
                                {item.title}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={styles.productPrice}>
                            ₹{item.price}
                          </span>
                        </td>
                        <td>
                          <div className={styles.quantityControl}>
                            <button
                              type="button"
                              className={styles.quantityBtn}
                              onClick={() => handleDecrease(item.id)}
                              disabled={item.quantity <= 1}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={14} />
                            </button>
                            <span className={styles.quantityValue}>
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              className={styles.quantityBtn}
                              onClick={() => handleIncrease(item.id)}
                              aria-label="Increase quantity"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </td>
                        <td>
                          <span className={styles.productTotal}>
                            ₹{item.price * item.quantity}
                          </span>
                        </td>
                        <td style={{ textAlign: "center" }}>
                          <button
                            type="button"
                            className={styles.removeBtn}
                            onClick={() => handleRemove(item.id)}
                            aria-label={`Remove ${item.title}`}
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View (< 768px) */}
              <div className={styles.mobileCardList}>
                {cartItems.map((item) => (
                  <div key={item.id} className={styles.mobileCartCard}>
                    <div className={styles.mobileTopRow}>
                      <div className={styles.mobileThumb}>
                        <img src={item.image} alt={item.title} />
                      </div>
                      <div className={styles.mobileInfo}>
                        <span className={styles.mobileCategory}>
                          {item.category}
                        </span>
                        <span className={styles.mobileTitle}>
                          {item.title}
                        </span>
                        <span className={styles.mobilePrice}>
                          ₹{item.price}
                        </span>
                      </div>
                      <button
                        type="button"
                        className={styles.mobileRemoveBtn}
                        onClick={() => handleRemove(item.id)}
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <div className={styles.mobileBottomRow}>
                      <div className={styles.quantityControl}>
                        <button
                          type="button"
                          className={styles.quantityBtn}
                          onClick={() => handleDecrease(item.id)}
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className={styles.quantityValue}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className={styles.quantityBtn}
                          onClick={() => handleIncrease(item.id)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <div className={styles.mobileTotalGroup}>
                        <span className={styles.mobileTotalLabel}>Item Total: </span>
                        <span className={styles.mobileTotalVal}>
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon Section */}
              <div className={styles.couponCard}>
                <div className={styles.couponLeft}>
                  <div className={styles.couponIcon}>
                    <Tag size={20} />
                  </div>
                  <div>
                    <h3 className={styles.couponHeading}>
                      Have a coupon code?
                    </h3>
                    <p className={styles.couponSubtext}>
                      Enter code to get extra instant discount
                    </p>
                  </div>
                </div>

                {appliedCoupon ? (
                  <div className={styles.appliedBadge}>
                    <CheckCircle2 size={16} />
                    <span>Coupon &apos;{appliedCoupon}&apos; Applied (-₹50)</span>
                  </div>
                ) : (
                  <form
                    onSubmit={handleApplyCoupon}
                    className={styles.couponForm}
                  >
                    <input
                      type="text"
                      className={styles.couponInput}
                      placeholder="Enter coupon (e.g. EXTRA10)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <button type="submit" className={styles.applyBtn}>
                      Apply
                    </button>
                  </form>
                )}
              </div>
              {couponError && (
                <span style={{ color: "#ef4444", fontSize: "13px", marginTop: "-12px", display: "block" }}>
                  {couponError}
                </span>
              )}

              {/* Actions Row (Continue Shopping) */}
              <div className={styles.actionsRow}>
                <Link href="/bookstore" className={styles.continueLink}>
                  <ArrowLeft size={16} />
                  <span>Continue Shopping</span>
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN: Free Shipping & Summary */}
            <div className={styles.rightColumn}>
              {/* Free Shipping Progress Card */}
              <div className={styles.shippingCard}>
                <div className={styles.shippingInfo}>
                  <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Truck size={18} />
                    {subtotal >= FREE_SHIPPING_THRESHOLD
                      ? "You've unlocked FREE shipping! 🎉"
                      : `Add ₹${amountNeededForFreeShipping} more for FREE shipping`}
                  </span>
                </div>
                <div className={styles.progressTrack}>
                  <div
                    className={styles.progressFill}
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>

              {/* Order Summary Card */}
              <div className={styles.summaryCard}>
                <h2 className={styles.summaryTitle}>
                  <span>Order Summary</span>
                  <ShoppingBag size={20} color="#f09525" />
                </h2>

                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span className={styles.summaryValue}>₹{subtotal}</span>
                </div>

                {discountAmount > 0 && (
                  <div className={styles.summaryRow}>
                    <span>Coupon Discount</span>
                    <span className={styles.discountValue}>
                      -₹{discountAmount}
                    </span>
                  </div>
                )}

                <div className={styles.summaryRow}>
                  <span>Shipping Fee</span>
                  <span className={styles.summaryValue}>
                    {shippingFee === 0 ? (
                      <span style={{ color: "#16a34a", fontWeight: "700" }}>
                        FREE
                      </span>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>

                <div className={styles.totalRow}>
                  <span>Total</span>
                  <span className={styles.totalAmount}>₹{finalTotal}</span>
                </div>

                <Link href="/checkout" className={styles.checkoutBtn}>
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* EMPTY CART STATE */
          <div className={styles.emptyContainer}>
            <div className={styles.emptyIconWrapper}>
              <ShoppingBag size={42} strokeWidth={1.8} />
            </div>
            <h2 className={styles.emptyTitle}>Your Cart is Empty</h2>
            <p className={styles.emptySubtitle}>
              Looks like you haven&apos;t added any books to your cart yet. Explore our bookstore to find great titles!
            </p>
            <Link href="/bookstore" className={styles.exploreBtn}>
              <Sparkles size={18} />
              <span>Explore Books</span>
            </Link>
          </div>
        )}

        {/* RECOMMENDED PRODUCTS ("You May Also Like") */}
        <section className={styles.recommendedSection}>
          <h2 className={styles.sectionTitle}>
            <span>You May Also Like</span>
            <Sparkles size={20} color="#f09525" />
          </h2>

          <div className={styles.recommendedGrid}>
            {RECOMMENDED_PRODUCTS.map((prod) => (
              <div key={prod.id} className={styles.productCard}>
                <div className={styles.cardImageWrapper}>
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className={styles.cardImage}
                  />
                  <button
                    type="button"
                    className={styles.wishlistBtn}
                    onClick={() => toggleWishlist(prod.id)}
                    aria-label="Add to wishlist"
                    style={{
                      color: wishlist.includes(prod.id) ? "#ef4444" : undefined,
                      fill: wishlist.includes(prod.id) ? "#ef4444" : "none",
                    }}
                  >
                    <Heart size={16} />
                  </button>
                </div>

                <span className={styles.cardCategory}>{prod.category}</span>
                <h3 className={styles.cardTitle}>{prod.title}</h3>

                <div className={styles.ratingRow}>
                  <Star size={13} fill="#f59e0b" color="#f59e0b" />
                  <span>{prod.rating}</span>
                  <span className={styles.ratingValue}>(Verified)</span>
                </div>

                <div className={styles.priceRow}>
                  <div className={styles.priceGroup}>
                    <span className={styles.currentPrice}>₹{prod.price}</span>
                    <span className={styles.oldPrice}>₹{prod.oldPrice}</span>
                  </div>
                  <button
                    type="button"
                    className={styles.addCartBtn}
                    onClick={() => handleAddToCart(prod)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
