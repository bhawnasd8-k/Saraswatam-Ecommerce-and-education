"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  return (
    <div className="shop-box-items style-2">
      <div className="book-thumb center">
        <Link href="/shop-details">
          <img src={product.image} alt={product.title} />
        </Link>

        {product.badge && product.badge.length > 0 && (
          <ul className="post-box">
            {product.badge.map((b, idx) => (
              <li key={idx}>{b}</li>
            ))}
          </ul>
        )}

        <ul className="shop-icon d-grid justify-content-center align-items-center">
          <li>
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="btn p-0 border-0 bg-transparent text-white"
              aria-label="Wishlist"
            >
              <i className={isWishlisted ? "fas fa-heart text-danger" : "far fa-heart"}></i>
            </button>
          </li>

          <li>
            <Link href="/shop-details">
              <img className="icon" src="/img/icon/shuffle.svg" alt="compare" />
            </Link>
          </li>

          <li>
            <Link href="/shop-details">
              <i className="far fa-eye"></i>
            </Link>
          </li>
        </ul>
      </div>

      <div className="shop-content">
        <h5>{product.category}</h5>

        <h3>
          <Link href="/shop-details">{product.title}</Link>
        </h3>

        <ul className="price-list">
          <li>{product.price}</li>
          {product.oldPrice && (
            <li>
              <del>{product.oldPrice}</del>
            </li>
          )}
        </ul>

        <ul className="author-post">
          <li className="authot-list">
            <span className="thumb">
              <img src="/img/testimonial/client-1.png" alt="author" />
            </span>
            <span className="content">{product.author || "Wilson"}</span>
          </li>

          <li className="star">
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-regular fa-star"></i>
          </li>
        </ul>
      </div>

      <div className="shop-button">
        <button onClick={handleAddToCart} className="theme-btn border-0 w-100">
          <i className="fa-solid fa-basket-shopping me-2"></i>
          {isAdded ? "Added!" : "Add To Cart"}
        </button>
      </div>
    </div>
  );
}

