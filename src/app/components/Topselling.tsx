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
    category: "Design Low Book",
    image: "/img/book/books01.png",
    title: "Sahastra Yog Prakash",
    price: "₹30.00",
    oldPrice: "₹39.99",
    author: "Wilson",
  },
  {
    id: 4,
    badge: [],
    category: "Design Low Book",
    image: "/img/book/mahakata.png",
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

export default function TopSellingBooksSection() {
  const [wishlist, setWishlist] = useState<Record<number, boolean>>({});
  const [cartState, setCartState] = useState<Record<number, boolean>>({});

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddToCart = (id: number) => {
    setCartState((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCartState((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  };

  return (
    <section className="shop-section section-padding fix">
      <div className="container">
        <div className="section-title-area d-flex justify-content-between align-items-center mb-4">
          <div className="section-title wow fadeInUp" data-wow-delay=".3s">
            <h2>Today&apos;s Offer For You</h2>
          </div>

          <Link
            href="/shop"
            className="theme-btn transparent-btn wow fadeInUp d-inline-flex align-items-center gap-2"
            data-wow-delay=".5s"
          >
            Explore More <i className="fa-solid fa-arrow-right-long"></i>
          </Link>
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

                  <ul className="price-list d-flex align-items-center gap-2 list-unstyled mb-2">
                    <li className="fw-bold text-success fs-5">{book.price}</li>
                    {book.oldPrice && (
                      <li className="text-muted text-decoration-line-through">
                        {book.oldPrice}
                      </li>
                    )}
                  </ul>

                  <ul className="author-post d-flex align-items-center justify-content-between list-unstyled">
                    <li className="authot-list d-flex align-items-center gap-2">
                      <span className="thumb">
                        <Image
                          src="/img/testimonial/client-1.png"
                          alt={book.author}
                          width={32}
                          height={32}
                          className="rounded-circle"
                        />
                      </span>
                      <span className="content text-muted">{book.author}</span>
                    </li>

                    <li className="star text-warning">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-regular fa-star"></i>
                    </li>
                  </ul>
                </div>

                <div className="shop-button mt-3">
                  <button
                    onClick={() => handleAddToCart(book.id)}
                    className="theme-btn w-100 d-flex align-items-center justify-content-center gap-2 border-0"
                  >
                    <i className="fa-solid fa-basket-shopping"></i>{" "}
                    {cartState[book.id] ? "Added!" : "Add To Cart"}
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}