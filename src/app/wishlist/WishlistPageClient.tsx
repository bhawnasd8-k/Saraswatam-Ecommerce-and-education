"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Heart,
  ShoppingCart,
  Check,
  Star,
  Sparkles,
  ArrowRight,
  Filter,
} from "lucide-react";
import styles from "./WishlistPage.module.css";

interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: string;
  rating: number;
  image: string;
  addedDate: number;
}

const INITIAL_WISHLIST_PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Bhagavad Gita As It Is",
    category: "Spiritual",
    price: 299,
    originalPrice: 499,
    discount: "40% OFF",
    rating: 4.8,
    image: "/img/book/01.png",
    addedDate: 4,
  },
  {
    id: 2,
    title: "Hindi Vyakaran Evam Rachna",
    category: "Educational",
    price: 220,
    originalPrice: 350,
    discount: "37% OFF",
    rating: 4.6,
    image: "/img/book/books01.png",
    addedDate: 3,
  },
  {
    id: 3,
    title: "NCERT Maths 10th Standard",
    category: "Exam Preparation",
    price: 350,
    originalPrice: 450,
    discount: "22% OFF",
    rating: 4.9,
    image: "/img/book/ram.png",
    addedDate: 2,
  },
  {
    id: 4,
    title: "NCERT Science 10th Standard",
    category: "Exam Preparation",
    price: 399,
    originalPrice: 500,
    discount: "20% OFF",
    rating: 4.7,
    image: "/img/book/childs.png",
    addedDate: 1,
  },
];

const DISCOVER_MORE_PRODUCTS: Product[] = [
  {
    id: 5,
    title: "Balmanoranjini Sanskritgitika",
    category: "Bal Sahitya",
    price: 499,
    originalPrice: 699,
    discount: "28% OFF",
    rating: 4.8,
    image: "/img/book/childs.png",
    addedDate: 0,
  },
  {
    id: 6,
    title: "Ayurveda Darshan Essentials",
    category: "Ayurveda",
    price: 599,
    originalPrice: 799,
    discount: "25% OFF",
    rating: 5.0,
    image: "/img/book/ram.png",
    addedDate: 0,
  },
  {
    id: 7,
    title: "Sanskrit Grammar Advanced",
    category: "Sanskrit",
    price: 399,
    originalPrice: 550,
    discount: "27% OFF",
    rating: 4.5,
    image: "/img/book/books01.png",
    addedDate: 0,
  },
  {
    id: 8,
    title: "Sahastra Yog Prakash",
    category: "Ayurveda",
    price: 399,
    originalPrice: 550,
    discount: "27% OFF",
    rating: 4.5,
    image: "/img/book/01.png",
    addedDate: 0,
  },
];

export interface WishlistPageClientProps {
  embedded?: boolean;
}

export default function WishlistPageClient({ embedded = false }: WishlistPageClientProps) {
  const [wishlist, setWishlist] = useState<Product[]>(INITIAL_WISHLIST_PRODUCTS);
  const [addedCartIds, setAddedCartIds] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("recently-added");

  // Remove item from wishlist
  const handleRemoveFromWishlist = (id: number) => {
    setWishlist((prev) => prev.filter((product) => product.id !== id));
  };

  // Add item to cart
  const handleAddToCart = (id: number) => {
    setAddedCartIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  // Filter & Sort calculation
  const filteredAndSortedWishlist = useMemo(() => {
    let result = [...wishlist];

    if (selectedCategory !== "All") {
      result = result.filter((item) => item.category === selectedCategory);
    }

    if (sortBy === "price-low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "highest-rated") {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // recently-added
      result.sort((a, b) => b.addedDate - a.addedDate);
    }

    return result;
  }, [wishlist, selectedCategory, sortBy]);

  const categories = ["All", "Spiritual", "Educational", "Exam Preparation"];

  const mainWishlistContent = (
    <>
      {/* Page Header */}
      <div className={styles.headerArea}>
        <div className={styles.collectionPill}>
          <span>My Collection</span>
        </div>
        <div className={styles.titleRow}>
          <h1 className={styles.mainTitle}>
            <span>My Wishlist</span>
            <Heart size={26} color="#ef4444" fill="#ef4444" />
          </h1>
          {wishlist.length > 0 && (
            <span className={styles.itemBadge}>
              {wishlist.length} {wishlist.length === 1 ? "Item" : "Items"}
            </span>
          )}
        </div>
        <p className={styles.subtitle}>
          Save your favorite books and come back to them anytime.
        </p>
      </div>

      {wishlist.length > 0 ? (
        <>
          {/* Toolbar: Category Filters & Sort */}
          <div className={styles.toolbarCard}>
            <div className={styles.filterPills}>
              <span style={{ fontSize: "13px", fontWeight: "700", color: "#475569", marginRight: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
                <Filter size={14} /> Filter:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`${styles.filterBtn} ${
                    selectedCategory === cat ? styles.filterBtnActive : ""
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className={styles.sortGroup}>
              <label htmlFor="sortSelect" className={styles.sortLabel}>
                Sort By:
              </label>
              <select
                id="sortSelect"
                className={styles.sortSelect}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recently-added">Recently Added</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="highest-rated">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className={styles.productGrid}>
            {filteredAndSortedWishlist.map((prod) => {
              const isAdded = addedCartIds.includes(prod.id);
              return (
                <div key={prod.id} className={styles.productCard}>
                  {/* Image Area with Heart Remove Button */}
                  <div className={styles.imageContainer}>
                    <img
                      src={prod.image}
                      alt={prod.title}
                      className={styles.productImage}
                    />
                    <button
                      type="button"
                      className={styles.heartButton}
                      onClick={() => handleRemoveFromWishlist(prod.id)}
                      aria-label={`Remove ${prod.title} from wishlist`}
                      title="Remove from Wishlist"
                    >
                      <Heart size={18} fill="#ef4444" color="#ef4444" />
                    </button>
                  </div>

                  {/* Book Details */}
                  <div>
                    <span className={styles.categoryBadge}>{prod.category}</span>
                    <h3 className={styles.productTitle}>{prod.title}</h3>

                    <div className={styles.ratingRow}>
                      <Star size={13} fill="#f59e0b" color="#f59e0b" />
                      <span>{prod.rating}</span>
                      <span className={styles.ratingText}>(Verified)</span>
                    </div>

                    <div className={styles.priceBlock}>
                      <span className={styles.currentPrice}>₹{prod.price}</span>
                      <span className={styles.originalPrice}>
                        ₹{prod.originalPrice}
                      </span>
                      <span className={styles.discountBadge}>
                        {prod.discount}
                      </span>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    type="button"
                    className={`${styles.addToCartBtn} ${
                      isAdded ? styles.addToCartBtnAdded : ""
                    }`}
                    onClick={() => handleAddToCart(prod.id)}
                  >
                    {isAdded ? (
                      <>
                        <Check size={16} />
                        <span>Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={16} />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* Empty Wishlist State */
        <div className={styles.emptyContainer}>
          <div className={styles.emptyIconWrapper}>
            <Heart size={42} strokeWidth={1.8} />
          </div>
          <h2 className={styles.emptyTitle}>Your Wishlist is Empty</h2>
          <p className={styles.emptySubtitle}>
            Save your favorite books and learning resources here to revisit them anytime.
          </p>
          <Link href="/bookstore" className={styles.exploreBtn}>
            <Sparkles size={18} />
            <span>Explore Books</span>
          </Link>
        </div>
      )}

      {/* DISCOVER MORE BOOKS SECTION */}
      <section className={styles.discoverSection}>
        <h2 className={styles.discoverHeading}>
          <span>Discover More Books</span>
          <Sparkles size={20} color="#f09525" />
        </h2>

        <div className={styles.productGrid}>
          {DISCOVER_MORE_PRODUCTS.map((prod) => {
            const isAdded = addedCartIds.includes(prod.id);
            const inWishlist = wishlist.some((item) => item.id === prod.id);

            return (
              <div key={prod.id} className={styles.productCard}>
                <div className={styles.imageContainer}>
                  <img
                    src={prod.image}
                    alt={prod.title}
                    className={styles.productImage}
                  />
                  <button
                    type="button"
                    className={styles.heartButton}
                    onClick={() => {
                      if (inWishlist) {
                        handleRemoveFromWishlist(prod.id);
                      } else {
                        setWishlist((prev) => [...prev, prod]);
                      }
                    }}
                    aria-label="Toggle Wishlist"
                    style={{
                      color: inWishlist ? "#ef4444" : "#94a3b8",
                      fill: inWishlist ? "#ef4444" : "none",
                      borderColor: inWishlist ? "#fecaca" : "#e2e8f0",
                    }}
                  >
                    <Heart size={18} />
                  </button>
                </div>

                <div>
                  <span className={styles.categoryBadge}>{prod.category}</span>
                  <h3 className={styles.productTitle}>{prod.title}</h3>

                  <div className={styles.ratingRow}>
                    <Star size={13} fill="#f59e0b" color="#f59e0b" />
                    <span>{prod.rating}</span>
                    <span className={styles.ratingText}>(Verified)</span>
                  </div>

                  <div className={styles.priceBlock}>
                    <span className={styles.currentPrice}>₹{prod.price}</span>
                    <span className={styles.originalPrice}>
                      ₹{prod.originalPrice}
                    </span>
                    <span className={styles.discountBadge}>
                      {prod.discount}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className={`${styles.addToCartBtn} ${
                    isAdded ? styles.addToCartBtnAdded : ""
                  }`}
                  onClick={() => handleAddToCart(prod.id)}
                >
                  {isAdded ? (
                    <>
                      <Check size={16} />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={16} />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );

  if (embedded) {
    return <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>{mainWishlistContent}</div>;
  }

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.contentContainer}>
        {/* Breadcrumb Navigation */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/" className={styles.breadcrumbLink}>
            Home
          </Link>
          <span className={styles.breadcrumbSeparator}>/</span>
          <span className={styles.breadcrumbActive}>Wishlist</span>
        </nav>

        {mainWishlistContent}
      </div>
    </div>
  );
}
