"use client";

import React, { useState } from "react";
import Link from "next/link";
import "../product-detail/product-detail.css";

interface ProductImage {
  id: number;
  src: string;
  alt: string;
  title: string;
}

interface RelatedProduct {
  id: number;
  name: string;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  mrp: string;
  price: string;
  discount: string;
}

export default function ProductDetail() {
  // Gallery state
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [relatedWishlist, setRelatedWishlist] = useState<{ [key: number]: boolean }>({});

  // Tabs state inside Description & Details card
  const [infoTab, setInfoTab] = useState<"description" | "statutory" | "policies">("description");

  const productImages: ProductImage[] = [
    {
      id: 1,
      src: "/img/products/product-detail/panchanaga-ganesha-1.jpg",
      alt: "Antique Brass Panchanaga Kirtimukha Wall Hanging Front View",
      title: "Front View - Intricate Brass Carving",
    },
    {
      id: 2,
      src: "/img/products/product-detail/panchanaga-ganesha-2.jpg",
      alt: "Close-up macro view showing detailed carving and Ganesha craftsmanship",
      title: "Close-up View - Ganesha & Prabhavali Craftsmanship",
    },
    {
      id: 3,
      src: "/img/products/product-detail/panchanaga-ganesha-3.jpg",
      alt: "Three-quarter angled view of the brass wall hanging",
      title: "Three-Quarter Perspective - Sculptural Relief Depth",
    },
    {
      id: 4,
      src: "/img/products/product-detail/panchanaga-ganesha-4.jpg",
      alt: "Lifestyle photograph of brass Panchanaga Kirtimukha in Indian home interior",
      title: "Lifestyle Display - Elegant Indian Living Decor",
    },
    {
      id: 5,
      src: "/img/products/product-detail/panchanaga-ganesha-5.jpg",
      alt: "Back-side view of brass wall hanging showing mounting structure",
      title: "Rear View - Sturdy Heavy-Duty Wall Mount",
    },
  ];

  const relatedProducts: RelatedProduct[] = [
    {
      id: 1,
      name: "Dhyana Mudra Antique Brass Buddha Idol",
      category: "Spiritual Sculptures",
      image: "/img/products/product-detail/brass-buddha.jpg",
      rating: 4.6,
      reviews: 18,
      mrp: "₹5,300",
      price: "₹4,499",
      discount: "15% OFF",
    },
    {
      id: 2,
      name: "Handcrafted Rosewood Elephant With Brass",
      category: "Wood Carvings",
      image: "/img/products/product-detail/wooden-elephant.jpg",
      rating: 4.7,
      reviews: 24,
      mrp: "₹3,500",
      price: "₹2,809",
      discount: "20% OFF",
    },
    {
      id: 3,
      name: "Boho Artist Woven Cotton Macrame Wall Hanging",
      category: "Textile Art",
      image: "/img/products/product-detail/macrame-hanging.jpg",
      rating: 4.5,
      reviews: 14,
      mrp: "₹1,890",
      price: "₹1,599",
      discount: "15% OFF",
    },
    {
      id: 4,
      name: "Silver Floral Engraved Pooja Urli Bowl",
      category: "Pooja Ware",
      image: "/img/products/product-detail/silver-pooja-bowl.jpg",
      rating: 4.6,
      reviews: 21,
      mrp: "₹7,000",
      price: "₹6,299",
      discount: "10% OFF",
    },
  ];

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? productImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === productImages.length - 1 ? 0 : prev + 1));
  };

  const toggleRelatedWishlist = (id: number) => {
    setRelatedWishlist((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="product-detail-page">
      {/* 1. Breadcrumb */}
      <div className="pd-breadcrumb-wrapper">
        <div className="container">
          <ul className="pd-breadcrumb">
            <li>
              <Link href="/">Home</Link>
              <span className="separator">&gt;</span>
            </li>
            <li>
              <Link href="/shop">Products</Link>
              <span className="separator">&gt;</span>
            </li>
            <li>
              <Link href="/shop">Wall Decor</Link>
              <span className="separator">&gt;</span>
            </li>
            <li className="active-crumb">
              Panchanaga Kirtimukha with Seated Ganesha on Top Wall Hanging
            </li>
          </ul>
        </div>
      </div>

      <div className="container">
        {/* 2. Main Two-Column Product Layout matching Reference Image Exactly */}
        <div className="pd-main-grid">
          {/* ========================================================== */}
          {/* LEFT COLUMN: Gallery Card + Description & Details Card     */}
          {/* ========================================================== */}
          <div className="pd-left-column">
            {/* Card 1: Product Image Gallery */}
            <div className="pd-card pd-gallery-card">
              <div className="pd-main-image-wrapper">
                <img
                  src={productImages[activeImageIndex].src}
                  alt={productImages[activeImageIndex].alt}
                  className="pd-main-image"
                  onClick={() => setIsLightboxOpen(true)}
                />

                {/* Floating Wishlist Heart Button */}
                <button
                  type="button"
                  className={`pd-floating-wishlist ${isWishlisted ? "active" : ""}`}
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  aria-label="Wishlist"
                  title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                >
                  <i className={isWishlisted ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
                </button>

                {/* Left / Right Gallery Navigation Arrows */}
                <button
                  type="button"
                  className="pd-gallery-nav-btn prev"
                  onClick={handlePrevImage}
                  aria-label="Previous image"
                >
                  <i className="fa-solid fa-chevron-left"></i>
                </button>

                <button
                  type="button"
                  className="pd-gallery-nav-btn next"
                  onClick={handleNextImage}
                  aria-label="Next image"
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>

                {/* Image Counter (e.g. 1/5) */}
                <div className="pd-gallery-counter">
                  {activeImageIndex + 1}/{productImages.length}
                </div>
              </div>

              {/* 5 Thumbnails Strip Below */}
              <div className="pd-thumbnail-strip">
                {productImages.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    className={`pd-thumbnail-item ${idx === activeImageIndex ? "active" : ""}`}
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img src={img.src} alt={img.alt} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ========================================================== */}
          {/* RIGHT COLUMN: Purchase Panel Card + Product Details Card  */}
          {/* ========================================================== */}

          <div className="pd-right-column">
            {/* Card 3: Purchase Panel Card */}
            <div className="pd-card pd-purchase-card">
              {/* Category Pill */}
              <div className="pd-category-pill">WALL DECOR</div>

              {/* Product Title */}
              <h1 className="pd-product-title">
                Panchanaga Kirtimukha With Seated Ganesha On Top Wall Hanging
              </h1>

              {/* Star Rating & Reviews */}
              <div className="pd-rating-line">
                <div className="pd-stars-wrap">
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                </div>
                <span className="pd-rating-val">4.8</span>
                <span className="pd-rating-divider">|</span>
                <span className="pd-reviews-count">12 Reviews</span>
              </div>

              {/* Pricing Box */}
              <div className="pd-pricing-box">
                <div className="pd-price-row">
                  <span className="pd-selling-price">₹9,999</span>
                  <span className="pd-original-price">₹12,500</span>
                  <span className="pd-discount-badge">20% OFF</span>
                </div>
                <span className="pd-taxes-text">Inclusive of all taxes</span>
              </div>

              {/* Stock Status & Shipping Estimates */}
              <div className="pd-status-row">
                <span className="pd-stock-badge">
                  <span className="pd-green-dot"></span> In Stock
                </span>
                <span className="pd-shipping-badge">
                  <i className="fa-solid fa-truck-fast"></i> Ships in 3–5 days
                </span>
              </div>

              {/* Quantity Selector */}
              <div className="pd-quantity-wrap">
                <label className="pd-qty-label">Quantity</label>
                <div className="pd-qty-control">
                  <button
                    type="button"
                    className="pd-qty-btn"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="pd-qty-val">{quantity}</span>
                  <button
                    type="button"
                    className="pd-qty-btn"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons: Add to Cart & Buy Now */}
              <div className="pd-buttons-row">
                <button type="button" className="pd-btn-add-cart">
                  <i className="fa-solid fa-cart-shopping"></i> Add to Cart
                </button>
                <button type="button" className="pd-btn-buy-now">
                  <i className="fa-solid fa-bolt"></i> Buy Now
                </button>
              </div>

              {/* Service Benefits / Trust Pills */}
              <div className="pd-benefits-row">
                <div className="pd-benefit-pill">
                  <i className="fa-solid fa-shield-check"></i>
                  <span>Secure Payment</span>
                </div>
                <div className="pd-benefit-pill">
                  <i className="fa-solid fa-truck-shield"></i>
                  <span>Trusted Shipping</span>
                </div>
                <div className="pd-benefit-pill">
                  <i className="fa-solid fa-rotate-left"></i>
                  <span>Easy Returns</span>
                </div>
              </div>

              {/* Also Available On Marketplaces */}
              <div className="pd-also-available social-icon">
                <h6>Also Available On:</h6>
                <a
                  href="https://www.amazon.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-market-badge"
                  title="Buy on Amazon"
                >
                  <img
                    src="/img/amazon.png"
                    alt="Amazon"
                  />
                </a>
              </div>
            </div>




            {/* Specifications Section */}
            <div className="pd-specs-section">
              <div className="pd-specs-heading-wrap">
                <h2 className="pd-specs-heading">Specifications</h2>
              </div>

              {/* Card 4: Product Specifications Card (3-Column Layout matching Reference Image 2) */}
              <div className="pd-card pd-specs-card">
                <div className="pd-specs-grid">
                  {/* Row 1: Dimensions */}
                  <div className="pd-spec-item">
                    <span className="pd-spec-label">Height:</span>
                    <span className="pd-spec-value">46 cm</span>
                  </div>
                  <div className="pd-spec-item">
                    <span className="pd-spec-label">Width:</span>
                    <span className="pd-spec-value">20 cm</span>
                  </div>
                  <div className="pd-spec-item">
                    <span className="pd-spec-label">Depth:</span>
                    <span className="pd-spec-value">6 cm</span>
                  </div>

                  {/* Row 2: Physical Specifications */}
                  <div className="pd-spec-item">
                    <span className="pd-spec-label">Weight:</span>
                    <span className="pd-spec-value">2.8 kg</span>
                  </div>
                  <div className="pd-spec-item">
                    <span className="pd-spec-label">Material:</span>
                    <span className="pd-spec-value">Brass</span>
                  </div>
                  <div className="pd-spec-item">
                    <span className="pd-spec-label">Brand:</span>
                    <span className="pd-spec-value">Artisan Market</span>
                  </div>

                  {/* Row 3: Identifiers */}
                  <div className="pd-spec-item">
                    <span className="pd-spec-label">SKU:</span>
                    <span className="pd-spec-value">AM-WD-001</span>
                  </div>
                  <div className="pd-spec-item">
                    <span className="pd-spec-label">Category:</span>
                    <span className="pd-spec-value">Wall Decor</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================== */}
        {/* FULL WIDTH (col-12): Description & Details Card            */}
        {/* ========================================================== */}
        <div className="pd-fullwidth-section">
          {/* Card 2: Description & Details Card */}
          <div className="pd-card pd-desc-details-card">
            <div className="pd-card-header-row">
              <span className="pd-card-header-icon">
                <i className="fa-solid fa-box-archive"></i>
              </span>
              <h3 className="pd-card-header-title">Description &amp; Details</h3>
            </div>

            {/* Tab Navigation Buttons */}
            <div className="pd-desc-tabs-nav" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={infoTab === "description"}
                className={`pd-desc-tab-btn ${infoTab === "description" ? "active" : ""}`}
                onClick={() => setInfoTab("description")}
              >
                Description
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={infoTab === "statutory"}
                className={`pd-desc-tab-btn ${infoTab === "statutory" ? "active" : ""}`}
                onClick={() => setInfoTab("statutory")}
              >
                Statutory Information
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={infoTab === "policies"}
                className={`pd-desc-tab-btn ${infoTab === "policies" ? "active" : ""}`}
                onClick={() => setInfoTab("policies")}
              >
                Shipping &amp; Policies
              </button>
            </div>

            {/* Tab Panel 1: Description Content */}
            {infoTab === "description" && (
              <div className="pd-desc-tab-panel">
                <h4 className="pd-desc-subheading">Description</h4>
                <div className="pd-desc-content-split">
                  <div className="pd-desc-text-col">
                    <p>
                      This Panchanaga Kirtimukha with Seated Ganesha on Top wall hanging is a perfect blend of traditional craftsmanship and divine symbolism. Made from high-quality brass, it brings positivity, prosperity and elegance to your home or office space.
                    </p>
                    <p>
                      The intricate detailing and antique finish make it a timeless piece of art that enhances the spiritual and aesthetic value of any space.
                    </p>
                  </div>

                  <div className="pd-desc-badges-col">
                    <div className="pd-desc-feature-badge">
                      <span className="pd-badge-sparkle">✦</span>
                      <span>Handcrafted Brass Artifact</span>
                    </div>
                    <div className="pd-desc-feature-badge">
                      <span className="pd-badge-sparkle">✦</span>
                      <span>Traditional Indian Design</span>
                    </div>
                    <div className="pd-desc-feature-badge">
                      <span className="pd-badge-sparkle">✦</span>
                      <span>Perfect for Home &amp; Office</span>
                    </div>
                    <div className="pd-desc-feature-badge">
                      <span className="pd-badge-sparkle">✦</span>
                      <span>Brings Positivity &amp; Prosperity</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab Panel 2: Statutory Information Content */}
            {infoTab === "statutory" && (
              <div className="pd-desc-tab-panel">
                <div className="pd-statutory-table-grid">
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Net Quantity</span>
                    <span className="pd-statutory-val">1 Unit (Handmade Brass Wall Plaque)</span>
                  </div>
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Origin</span>
                    <span className="pd-statutory-val">Handcrafted in Moradabad, Uttar Pradesh, India</span>
                  </div>
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Conveyance</span>
                    <span className="pd-statutory-val">Surface Express Tracked Cargo</span>
                  </div>
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Postage &amp; Handling</span>
                    <span className="pd-statutory-val">Complimentary Insured Packaging across India</span>
                  </div>
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Warranty</span>
                    <span className="pd-statutory-val">6 Months Authentic Metal Tarnish &amp; Guarantee</span>
                  </div>
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Exchange</span>
                    <span className="pd-statutory-val">7 Days Hassle-Free Exchange on Transit Damage</span>
                  </div>
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Return / Refund</span>
                    <span className="pd-statutory-val">7 Days Doorstep Return &amp; 100% Secure Refund</span>
                  </div>
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Customer Care Mail</span>
                    <span className="pd-statutory-val">support@saraswatam.com</span>
                  </div>
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Customer Care Mobile</span>
                    <span className="pd-statutory-val">+91 76696 97444</span>
                  </div>
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Customer Care Address</span>
                    <span className="pd-statutory-val">Artisan Heritage Guild, Institutional Area, New Delhi - 110001</span>
                  </div>
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Grievances</span>
                    <span className="pd-statutory-val">Senior Grievance Officer: grievance@saraswatam.com</span>
                  </div>
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Security</span>
                    <span className="pd-statutory-val">PCI-DSS Level 1 256-Bit SSL Encrypted Transactions</span>
                  </div>
                  <div className="pd-statutory-row">
                    <span className="pd-statutory-key">Manufacturer</span>
                    <span className="pd-statutory-val">Vedic Shilpakala Craft Collective LLP, Moradabad</span>
                  </div>
                </div>
              </div>
            )}

            {/* Tab Panel 3: Shipping & Policies Content */}
            {infoTab === "policies" && (
              <div className="pd-desc-tab-panel">
                <div className="pd-policy-blocks-wrap">
                  <div className="pd-policy-block">
                    <div className="pd-policy-block-head">
                      <i className="fa-solid fa-truck"></i>
                      <strong>Delivery &amp; Shipping</strong>
                    </div>
                    <p>
                      All handcrafted brass artifacts are packed with dual-layer heavy-duty impact-resistant foam and reinforced packaging. Standard delivery takes 3–5 business days across major metro cities, and 5–7 days for non-metro areas with complete tracking and complimentary transit insurance.
                    </p>
                  </div>

                  <div className="pd-policy-block">
                    <div className="pd-policy-block-head">
                      <i className="fa-solid fa-rotate-left"></i>
                      <strong>7-Day Easy Returns &amp; Exchange</strong>
                    </div>
                    <p>
                      Stress-free 7-day doorstep return and replacement guarantee. If your artifact arrives damaged or defective, initiate a return for free doorstep pickup and 100% refund.
                    </p>
                  </div>

                  <div className="pd-policy-block">
                    <div className="pd-policy-block-head">
                      <i className="fa-solid fa-headset"></i>
                      <strong>Artisan Concierge Support</strong>
                    </div>
                    <p>
                      Available Mon–Sat (9:30 AM to 6:30 PM IST). Telephone: +91 76696 97444 | Email: support@saraswatam.com.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3. "You May Also Like" Related Products Section */}
        <section className="pd-related-section">
          <div className="pd-related-header">
            <h2 className="pd-related-title">You May Also Like</h2>
            <Link href="/shop" className="pd-related-view-all">
              View All &gt;
            </Link>
          </div>

          <div className="pd-related-grid">
            {relatedProducts.map((item) => (
              <div key={item.id} className="pd-product-card">
                <div className="pd-card-thumb-wrap">
                  <img src={item.image} alt={item.name} />
                  <span className="pd-card-discount">{item.discount}</span>
                  <button
                    type="button"
                    className={`pd-card-wishlist ${relatedWishlist[item.id] ? "active" : ""}`}
                    onClick={() => toggleRelatedWishlist(item.id)}
                    title="Wishlist"
                    aria-label="Add to wishlist"
                  >
                    <i className={relatedWishlist[item.id] ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
                  </button>
                </div>
                <div className="pd-card-body">
                  <h4 className="pd-card-title">{item.name}</h4>
                  <div className="pd-card-rating">
                    <span className="pd-card-stars">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                    </span>
                    <span className="pd-card-rating-text">
                      {item.rating} ({item.reviews})
                    </span>
                  </div>
                  <div className="pd-card-pricing">
                    <span className="pd-card-selling">{item.price}</span>
                    <span className="pd-card-mrp">{item.mrp}</span>
                  </div>
                  <div className="pd-buttons-row">
                    <button type="button" className="pd-btn-add-cart">
                      <i className="fa-solid fa-cart-shopping"></i> Add to Cart
                    </button>
                    <button type="button" className="pd-btn-buy-now">
                      <i className="fa-solid fa-bolt"></i> Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox Modal for Zoom */}
      {isLightboxOpen && (
        <div className="pd-lightbox-overlay" onClick={() => setIsLightboxOpen(false)}>
          <div className="pd-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pd-lightbox-close"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close zoomed view"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
            <img
              src={productImages[activeImageIndex].src}
              alt={productImages[activeImageIndex].alt}
              className="pd-lightbox-img"
            />


          </div>
        </div>
      )}
    </div>
  );
}
