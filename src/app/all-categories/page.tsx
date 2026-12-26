"use client";

import Link from "next/link";
import Breadcrumb from "@/app/components/common/Breadcrumb";
import "./all-categories.css";

const categories = [
  {
    id: 1,
    title: "Book Store",
    image: "/img/book/booksa.png",
    link: "/bookstore",
  },
  {
    id: 2,
    title: "MCQ Test Book",
    image: "/img/book/mcq.png",
    link: "/mcqbooks",
  },
  {
    id: 3,
    title: "Buy Book & Learn Free",
    image: "/img/book/onlineclass.png",
    link: "/buy-book-learn-free",
  },
  {
    id: 4,
    title: "E-Book",
    image: "/img/book/ebook.png",
    link: "/ebooks",
  },
  {
    id: 5,
    title: "Teachers Near You",
    image: "/img/book/teacher.png",
    link: "/teachers-near-you",
  },
  {
    id: 6,
    title: "Products",
    image: "/img/book/parcel.png",
    link: "/shop",
  },
  {
    id: 7,
    title: "DIGITAL BOOK (Pdf)",
    image: "/img/book/download.png",
    link: "/downloads",
  },
  {
    id: 8,
    title: "Blog",
    image: "/img/book/LEARNING.png",
    link: "/blog",
  },
  {
    id: 9,
    title: "Important Links",
    image: "/img/book/LINK.png",
    link: "/important-links",
  },
  {
    id: 10,
    title: "Gallery",
    image: "/img/book/GALLERY.png",
    link: "/gallery",
  },
];

export default function AllCategoriesPage() {
  return (
    <>
      {/* Breadcrumb Navigation */}
      <Breadcrumb title="All Categories" />

      {/* Main All Categories Section */}
      <section className="all-categories-section fix">
        <div className="container">
          {/* Header */}
          <div className="all-categories-header text-center">
            <div className="all-categories-pill">
              <span>Saraswatam Hub</span>
            </div>
            <h1 className="all-categories-title">Top Categories</h1>
            <p className="all-categories-subtitle">
              Browse through our complete collection of educational resources, books, test series, and learning tools.
            </p>
          </div>

          {/* Grid of Categories */}
          <div className="categories-grid">
            {categories.map((cat) => (
              <Link key={cat.id} href={cat.link} className="category-card">
                <div className="category-icon-circle">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="category-icon-img"
                  />
                </div>
                <h3 className="category-title">{cat.title}</h3>
                <div className="category-arrow">
                  <i className="fas fa-chevron-right"></i>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
