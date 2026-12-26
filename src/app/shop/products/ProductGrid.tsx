"use client";

import React, { useState } from "react";
import Image from "next/image";
import { products } from "@/app/productData";
import Link from "next/link";

export default function ProductGrid() {
  const [wishlist, setWishlist] = useState<Record<number, boolean>>({});
  const [addedItems, setAddedItems] = useState<Record<number, boolean>>({});

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddToCart = (id: number) => {
    setAddedItems((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  };

  return (
    <>
      <div className="product-grid">
        {products.map((book) => {
          const detailUrl = book.link || "/product-detail";
          return (
            <div className="product-card" key={book.id}>
              <div className="product-image">
                {book.badge && (
                  <span className="product-badge">
                    {book.badge}
                  </span>
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleWishlist(book.id);
                  }}
                  className={`wishlist-btn ${wishlist[book.id] ? "active" : ""}`}
                  aria-label="Wishlist"
                  title={wishlist[book.id] ? "Remove from Wishlist" : "Add to Wishlist"}
                >
                  <i
                    className={
                      wishlist[book.id]
                        ? "fa-solid fa-heart text-danger"
                        : "fa-regular fa-heart"
                    }
                  ></i>
                </button>

                <Link href={detailUrl} className="d-block w-100 h-100">
                  <Image
                    src={book.image}
                    alt={book.title}
                    width={300}
                    height={360}
                    className="w-100 h-100 d-block"
                    style={{ objectFit: "contain" }}
                  />
                </Link>
              </div>

              <div className="product-content">
                <span className="product-category">
                  {book.category}
                </span>

                <h3>
                  <Link
                    href={detailUrl}
                    className="text-decoration-none"
                    style={{ color: "inherit" }}
                  >
                    {book.title}
                  </Link>
                </h3>

                <div className="product-rating">
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-regular fa-star"></i>
                  <span>{book.rating}</span>
                </div>

                <div className="product-price">
                  <span>₹{book.price}</span>
                  {book.oldPrice && <del>₹{book.oldPrice}</del>}
                </div>

                <button
                  type="button"
                  onClick={() => handleAddToCart(book.id)}
                  className="theme-btn w-100"
                >
                  <i className="fa-solid fa-cart-shopping"></i>{" "}
                  {addedItems[book.id] ? "Added!" : "Add To Cart"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <section>
        <nav className="book-pagination">
          <button className="page-btn">
            <i className="fa-solid fa-angle-left"></i>
          </button>
          <button className="page-number active">1</button>
          <button className="page-number">2</button>
          <button className="page-number">3</button>
          <span className="page-dots">...</span>
          <button className="page-number">10</button>
          <button className="page-btn">
            <i className="fa-solid fa-angle-right"></i>
          </button>
        </nav>
      </section>
    </>
  );
}
