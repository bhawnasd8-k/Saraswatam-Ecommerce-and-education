"use client";

import Link from "next/link";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const products = [
  {
    id: 1,
    badge: ["-30%"],
    image: "/img/book/01.png",
    category: "Design Low Book",
    title: "Natya Shastra",
    price: "₹30.00",
    oldPrice: "₹39.99",
    author: "Wilson",
  },
  {
    id: 2,
    badge: [],
    image: "/img/book/childs.png",
    category: "Bal Sahitiya",
    title: "Balmanoranjini Sanskritgitika",
    price: "₹30.00",
    oldPrice: "₹39.99",
    author: "Wilson",
  },
  {
    id: 3,
    badge: ["-30%"],
    image: "/img/book/books01.png",
    category: "Design Low Book",
    title: "Sahastra Yog Prakash",
    price: "₹30.00",
    oldPrice: "₹39.99",
    author: "Wilson",
  },
  {
    id: 4,
    badge: [],
    image: "/img/book/mahakata.png",
    category: "Design Low Book",
    title: "Ramayan Sandarshika",
    price: "₹30.00",
    oldPrice: "₹39.99",
    author: "Wilson",
  },
  {
    id: 5,
    badge: ["-30%"],
    image: "/img/book/ram.png",
    category: "Design Low Book",
    title: "Ramayan Sandarshika",
    price: "₹30.00",
    oldPrice: "₹39.99",
    author: "Wilson",
  },
];

export default function RelatedProducts() {
  return (
    <section className="related-products-section section-padding">
      <div className="container">
        {/* Section Heading */}
        <div className="section-title text-center mb-4">
          <h2 className="mb-2 wow fadeInUp" data-wow-delay=".3s">
            Related Products
          </h2>
          <p className="wow fadeInUp" data-wow-delay=".5s">
            Discover more books you may love. Explore our related collection and find your next favorite read, from timeless classics to inspiring new titles.
          </p>
        </div>

        {/* Products Slider */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={12}
          slidesPerView={2}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            576: {
              slidesPerView: 2,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            992: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
            1200: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
          className="related-products-slider"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="related-product-card">
                {/* Image Area */}
                <div className="product-image-container">
                  <Link href={`/shop-details/${product.id}`} className="image-wrapper">
                    <Image
                      src={product.image}
                      alt={product.title}
                      width={300}
                      height={400}
                      className="product-img"
                    />
                  </Link>

                  {/* Discount Badge */}
                  {product.badge.length > 0 && (
                    <span className="discount-badge">
                      {product.badge[0]}
                    </span>
                  )}

                  {/* Wishlist Button */}
                  <Link href="/shop-cart" className="wishlist-btn" aria-label="Add to Wishlist">
                    <i className="far fa-heart"></i>
                  </Link>
                </div>

                {/* Product Content */}
                <div className="product-card-body">
                  <div className="product-category">{product.category}</div>
                  
                  <h3 className="product-title">
                    <Link href={`/shop-details/${product.id}`}>
                      {product.title}
                    </Link>
                  </h3>

                  <div className="product-price-row">
                    <span className="current-price">{product.price}</span>
                    {product.oldPrice && (
                      <span className="old-price">{product.oldPrice}</span>
                    )}
                  </div>

                  <div className="product-meta-row">
                    <span className="author-name">{product.author}</span>
                    <div className="rating-stars">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-regular fa-star"></i>
                    </div>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <div className="product-card-footer">
                  <Link
                    href={`/shop-details/${product.id}`}
                    className="add-to-cart-btn"
                  >
                    <i className="fa-solid fa-basket-shopping"></i>
                    <span>Add To Cart</span>
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}