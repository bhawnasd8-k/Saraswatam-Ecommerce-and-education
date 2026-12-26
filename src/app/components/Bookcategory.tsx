"use client";

import Link from "next/link";

const categories = [
  {
    image: "/img/book/booksa.png",
    title: "Book Store",
    link: "/bookstore",
  },
  {
    image: "/img/book/mcq.png",
    title: "MCQ Test Book",
    link: "/mcqbooks",
  },
  {
    image: "/img/book/onlineclass.png",
    title: "Buy Book & Learn Free",
    link: "/buy-book-learn-free",
  },
  {
    image: "/img/book/ebook.png",
    title: "E-Book",
    link: "/ebooks",
  },
  {
    image: "/img/book/teacher.png",
    title: "Teachers Near You",
    link: "/teachers-near-you",
  },
  {
    image: "/img/book/parcel.png",
    title: "Products",
    link: "/shop",
  },
  {
    image: "/img/book/download.png",
    title: "DIGITAL BOOK (Pdf)",
    link: "/downloads",
  },
  {
    image: "/img/book/LEARNING.png",
    title: "Blog",
    link: "/blog",
  },
  {
    image: "/img/book/LINK.png",
    title: "Important Links",
    link: "/important-links",
  },
  {
    image: "/img/book/GALLERY.png",
    title: "Gallery",
    link: "/gallery",
  },
];

export default function BookCategoriesSection() {
  return (
    <section className="book-catagories-section fix section-padding">
      <div className="container">
        <div className="book-catagories-wrapper">
          <div className="section-title text-center">
            <h2 className="wow fadeInUp" data-wow-delay=".3s">
              Our Attractions 
            </h2>
          </div>

          {/* Static Prominent Grid */}
          <div className="category-static-grid">
            {categories.map((item, index) => (
              <Link
                href={item.link}
                className="category-static-item"
                key={index}
              >
                <div className="book-thumb">
                  <img src={item.image} alt={item.title} />
                </div>
                <h3>{item.title}</h3>
              </Link>
            ))}
          </div>

          {/* Explore More Button */}
          <div
            className="text-center mt-4 pt-2 wow fadeInUp"
            data-wow-delay=".3s"
          >
            <Link
              href="/all-categories"
              className="theme-btn rounded-pill px-5 py-3 d-inline-flex align-items-center gap-2 fw-bold"
            >
              Explore More
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}