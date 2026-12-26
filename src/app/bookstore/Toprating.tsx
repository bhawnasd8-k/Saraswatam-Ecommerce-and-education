"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";

const books = [
  {
    id: 1,
    image: "/img/book/01.png",
    badge: ["Hot"],
    category: "Bal Sahitiya",
    title: "Balmanoranjini Sanskritgitika",
    price: "₹30.00",
    oldPrice: "₹39.99",
  },
  {
    id: 2,
    image: "/img/book/mahakata.png",
    badge: [],
    category: "Bal Sahitiya",
    title: "Balmanoranjini Sanskritgitika",
    price: "₹45.00",
    oldPrice: "₹59.00",
  },
  {
    id: 3,
    image: "/img/book/ram.png",
    badge: ["Hot"],
    category: "Bal Sahitiya",
    title: "Balmanoranjini Sanskritgitika",
    price: "₹55.00",
    oldPrice: "₹70.00",
  },
  {
    id: 4,
    image: "/img/book/childs.png",
    badge: [],
    category: "Bal Sahitiya",
    title: "Balmanoranjini Sanskritgitika",
    price: "₹40.00",
    oldPrice: "₹52.00",
  },
  {
    id: 5,
    image: "/img/book/books01.png",
    badge: ["Hot"],
    category: "Bal Sahitiya",
    title: "Balmanoranjini Sanskritgitika",
    price: "₹35.00",
    oldPrice: "₹49.00",
  },
];

export default function TopRatingBooksSection() {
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
    <section className="top-ratting-book-section fix section-padding section-bg">
      <div className="container">
        <div className="top-ratting-book-wrapper">
          <div className="tsb-header d-flex justify-content-between align-items-center mb-4">
            <div className="tsb-header-left">
              <span className="tsb-subtitle">🔥 Best Sellers</span>
              <h2>Top Selling Books</h2>
            </div>

            <div className="tsb-header-right">
              <Link href="/shop" className="theme-btn d-inline-flex align-items-center gap-2">
                View All Books
                <i className="fa-solid fa-arrow-right-long ms-2"></i>
              </Link>
            </div>
          </div>

          <Swiper
            modules={[Autoplay, Navigation]}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            spaceBetween={24}
            breakpoints={{
              0: { slidesPerView: 1 },
              576: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              992: { slidesPerView: 4 },
            }}
            className="book-swiper"
          >
            {books.map((book) => (
              <SwiperSlide key={book.id}>
                <div className="shop-box-items style-2 h-100 d-flex flex-column justify-content-between">
                  <div className="book-thumb center position-relative w-100 overflow-hidden rounded-3">
                    <Link href="/shop-details" className="d-block w-100 p-2">
                      <Image
                        src={book.image}
                        alt={book.title}
                        width={300}
                        height={380}
                        className="w-100 h-auto d-block"
                        style={{ width: "100%", height: "260px", objectFit: "contain" }}
                      />
                    </Link>

                    {book.badge.length > 0 && (
                      <ul className="post-box position-absolute top-0 start-0 m-2 list-unstyled">
                        {book.badge.map((item, index) => (
                          <li key={index} className="badge bg-danger">
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleWishlist(book.id);
                      }}
                      className={`book-card-wishlist-btn ${wishlist[book.id] ? "active" : ""}`}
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
                  </div>

                  <div className="shop-content mt-3">
                    <h5 className="text-muted fs-6">{book.category}</h5>

                    <h3 className="fs-5 fw-bold my-1">
                      <Link href="/shop-details">{book.title}</Link>
                    </h3>

                    <ul className="author-post list-unstyled my-2">
                      <li className="star text-warning">
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-solid fa-star"></i>
                        <i className="fa-regular fa-star"></i>
                      </li>
                    </ul>

                    <div className="book-price d-flex align-items-center gap-2">
                      <span className="current-price fw-bold text-success fs-5">
                        {book.price}
                      </span>
                      {book.oldPrice && (
                        <span className="old-price text-muted text-decoration-line-through">
                          {book.oldPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="shop-button mt-3">
                    <button
                      onClick={() => handleAddToCart(book.id)}
                      className="theme-btn w-100 d-flex align-items-center justify-content-center gap-2 border-0"
                    >
                      <i className="fa-solid fa-basket-shopping"></i>{" "}
                      {addedItems[book.id] ? "Added!" : "Add To Cart"}
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}