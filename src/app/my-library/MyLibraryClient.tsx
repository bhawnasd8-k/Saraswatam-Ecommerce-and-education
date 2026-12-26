"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  BookOpen,
  Search,
  X,
  Heart,
  Share2,
  Calendar,
  ShieldCheck,
  Headphones,
  Star,
  ExternalLink,
  Download,
  CheckCircle2,
  AlertCircle,
  FileText,
} from "lucide-react";
import "./myLibrary.css";

export interface LibraryBook {
  id: string;
  title: string;
  category: string;
  author: string;
  description: string;
  validTill: string;
  discountBadge: string;
  coverImage: string;
  pdfUrl: string;
}

export const SAMPLE_LIBRARY_BOOKS: LibraryBook[] = [
  {
    id: "lib-1",
    title: "Competitive Exam Master Book",
    category: "Exam Preparation",
    author: "Saraswatam Experts",
    description:
      "Complete preparation for all major competitive exams with updated syllabus, practice sets and expert guidance.",
    validTill: "Valid till 30 Nov 2026",
    discountBadge: "33% OFF",
    coverImage: "/img/downloads_hero_book_visual.jpg",
    pdfUrl: "/pdf/book.pdf",
  },
  {
    id: "lib-2",
    title: "Banking Exam Guide",
    category: "Banking & Insurance",
    author: "Saraswatam Experts",
    description:
      "Focused study material for banking exams with previous year papers, mock tests and concept notes.",
    validTill: "Valid till 15 Dec 2026",
    discountBadge: "33% OFF",
    coverImage: "/img/buy-book-learn-free-hero.jpg",
    pdfUrl: "/pdf/book.pdf",
  },
  {
    id: "lib-3",
    title: "Railway Exam Success Book",
    category: "Railway Exams",
    author: "Saraswatam Experts",
    description:
      "Complete guide for RRB exams with updated syllabus, practice questions and expert tips.",
    validTill: "Valid till 10 Jan 2027",
    discountBadge: "33% OFF",
    coverImage: "/img/teachers-near-you-hero.jpg",
    pdfUrl: "/pdf/book.pdf",
  },
  {
    id: "lib-4",
    title: "SSC Combined Graduate Book",
    category: "SSC Exams",
    author: "Saraswatam Experts",
    description:
      "Comprehensive preparation for SSC exams with study material, test series and solutions.",
    validTill: "Valid till 20 Dec 2026",
    discountBadge: "33% OFF",
    coverImage: "/img/downloads_hero_book_visual.jpg",
    pdfUrl: "/pdf/book.pdf",
  },
  {
    id: "lib-5",
    title: "UP Police Constable Book",
    category: "State Exams",
    author: "Saraswatam Experts",
    description:
      "Complete preparation guide for UP Police Constable exam with practice sets and model papers.",
    validTill: "Valid till 05 Jan 2027",
    discountBadge: "33% OFF",
    coverImage: "/img/downloads_hero_book_visual.jpg",
    pdfUrl: "/pdf/book.pdf",
  },
  {
    id: "lib-6",
    title: "General Knowledge Booster",
    category: "General Knowledge",
    author: "Saraswatam Experts",
    description:
      "Latest GK material with current affairs, static GK and important facts for all competitive exams.",
    validTill: "Valid till 18 Dec 2026",
    discountBadge: "33% OFF",
    coverImage: "/img/buy-book-learn-free-hero.jpg",
    pdfUrl: "/pdf/book.pdf",
  },
];

export interface MyLibraryClientProps {
  embedded?: boolean;
}

export default function MyLibraryClient({ embedded = false }: MyLibraryClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [activeReaderBook, setActiveReaderBook] = useState<LibraryBook | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize wishlist from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("saraswatam_library_wishlist");
      if (saved) {
        setWishlist(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const toggleWishlist = (bookId: string, title: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(bookId);
      const updated = exists ? prev.filter((id) => id !== bookId) : [...prev, bookId];
      try {
        localStorage.setItem("saraswatam_library_wishlist", JSON.stringify(updated));
      } catch {
        // ignore
      }
      showToast(exists ? `Removed "${title}" from favorites` : `Saved "${title}" to favorites ❤️`);
      return updated;
    });
  };

  const handleShare = async (book: LibraryBook) => {
    if (typeof window !== "undefined") {
      const shareUrl = `${window.location.origin}/my-library?book=${book.id}`;
      if (navigator.clipboard) {
        try {
          await navigator.clipboard.writeText(shareUrl);
          showToast(`Link for "${book.title}" copied to clipboard!`);
          return;
        } catch {
          // ignore
        }
      }
      showToast(`Link: ${shareUrl}`);
    }
  };

  const filteredBooks = useMemo(() => {
    if (!searchQuery.trim()) return SAMPLE_LIBRARY_BOOKS;
    const q = searchQuery.toLowerCase().trim();
    return SAMPLE_LIBRARY_BOOKS.filter((book) => {
      return (
        book.title.toLowerCase().includes(q) ||
        book.category.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.description.toLowerCase().includes(q)
      );
    });
  }, [searchQuery]);

  // Lock body scroll when reader modal is open
  useEffect(() => {
    if (activeReaderBook) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeReaderBook]);

  const libraryContent = (
    <>
      {/* ==================================================================
          1. HEADER BANNER
          ================================================================== */}
      <div className="library-banner">
          <div className="library-banner-inner">
            <div className="library-banner-content">
              <div className="library-banner-header">
                <div className="library-banner-icon-badge">
                  <BookOpen size={30} strokeWidth={2.2} />
                </div>
                <h1 className="library-banner-title">My Library</h1>
              </div>
              <p className="library-banner-desc">
                Access your purchased digital books anytime, anywhere. Explore, read and continue
                your learning journey.
              </p>
            </div>

            <div className="library-banner-illustration">
              <img
                src="/img/library/banner-illustration-hd.png"
                alt="My Library Illustration"
                width={310}
                height={160}
              />
            </div>
          </div>
        </div>

        {/* ==================================================================
            2. PURCHASED DIGITAL BOOKS SECTION HEADER & SEARCH
            ================================================================== */}
        <section className="library-section-header">
          <div className="library-section-title-wrap">
            <h2 className="library-section-title">Purchased Digital Books</h2>
            <p className="library-section-subtitle">
              Your purchased books are available here. Enjoy unlimited access for 1 year.
            </p>
          </div>

          <div className="library-search-wrap">
            <Search className="library-search-icon" size={18} />
            <input
              type="text"
              className="library-search-input"
              placeholder="Search your books..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search your books"
            />
            {searchQuery && (
              <button
                type="button"
                className="library-search-clear"
                onClick={() => setSearchQuery("")}
                title="Clear search"
                aria-label="Clear search input"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </section>

        {/* ==================================================================
            3. BOOK CARDS GRID
            ================================================================== */}
        {filteredBooks.length > 0 ? (
          <div className="library-books-grid">
            {filteredBooks.map((book) => {
              const isWishlisted = wishlist.includes(book.id);

              return (
                <article key={book.id} className="library-book-card">
                  {/* Card Cover Wrap */}
                  <div className="library-card-cover-wrap">
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="library-card-cover-img"
                      loading="lazy"
                    />
                    {book.discountBadge && (
                      <span className="library-card-discount-badge">{book.discountBadge}</span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="library-card-body">
                    {/* Top Row: Category + Actions (Heart & Share) */}
                    <div className="library-card-top-row">
                      <span className="library-card-category">{book.category}</span>


                    </div>

                    {/* Book Title */}
                    <h3 className="library-card-title" title={book.title}>
                      {book.title}
                    </h3>

                    {/* Author */}
                    <p className="library-card-author">
                      Author: <strong>{book.author}</strong>
                    </p>

                    {/* Short Description */}
                    <p className="library-card-desc">{book.description}</p>

                    {/* Validity Date */}
                    <div className="library-card-validity">
                      <Calendar className="library-card-validity-icon" size={15} />
                      <span>{book.validTill}</span>
                    </div>

                    {/* Full Width Read Now Button */}
                    <button
                      type="button"
                      className="library-read-btn"
                      onClick={() => setActiveReaderBook(book)}
                      aria-label={`Read ${book.title} now`}
                    >
                      Read Now
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Search Empty State */
          <div className="library-empty-state">
            <div className="library-empty-icon">
              <Search size={32} />
            </div>
            <h3 className="library-empty-title">No books found</h3>
            <p className="library-empty-desc">
              We couldn&apos;t find any books matching &ldquo;{searchQuery}&rdquo;. Try checking for
              typos or searching by a different exam or category.
            </p>
            <button
              type="button"
              className="library-empty-btn"
              onClick={() => setSearchQuery("")}
            >
              Clear Search
            </button>
          </div>
        )}

        {/* ==================================================================
            4. FOOTER BENEFITS STRIP
            ================================================================== */}
        <div className="library-benefits-strip">
          <div className="library-benefits-grid">
            <div className="library-benefit-item">
              <ShieldCheck className="library-benefit-icon" size={24} strokeWidth={2} />
              <span>100% Secure Payment</span>
            </div>

            <div className="library-benefit-item">
              <Headphones className="library-benefit-icon" size={24} strokeWidth={2} />
              <span>24/7 Customer Support</span>
            </div>

            <div className="library-benefit-item">
              <BookOpen className="library-benefit-icon" size={24} strokeWidth={2} />
              <span>Trusted by 1 Lakh+ Learners</span>
            </div>

            <div className="library-benefit-item">
              <Star className="library-benefit-icon" size={24} strokeWidth={2} />
              <span>Quality Content</span>
            </div>
          </div>
        </div>
    </>
  );

  return (
    <>
      {embedded ? (
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "20px" }}>
          {libraryContent}
        </div>
      ) : (
        <main className="my-library-page">
          <div className="container">{libraryContent}</div>
        </main>
      )}

      {/* ==================================================================
          5. DIGITAL READER MODAL
          ================================================================== */}
      {activeReaderBook && (
        <div
          className="library-reader-backdrop"
          onClick={() => setActiveReaderBook(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="library-reader-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="library-reader-header">
              <div className="library-reader-info">
                <div className="library-reader-icon">
                  <FileText size={20} />
                </div>
                <div>
                  <h4 className="library-reader-title">{activeReaderBook.title}</h4>
                  <p className="library-reader-meta">
                    {activeReaderBook.category} • {activeReaderBook.author} • {activeReaderBook.validTill}
                  </p>
                </div>
              </div>

              <div className="library-reader-actions">
                <a
                  href={activeReaderBook.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="library-reader-action-btn"
                  title="Open PDF in new tab"
                >
                  <ExternalLink size={15} />
                  <span>Open Fullscreen</span>
                </a>
                <a
                  href={activeReaderBook.pdfUrl}
                  download={`${activeReaderBook.title.replace(/\s+/g, "-")}.pdf`}
                  className="library-reader-action-btn"
                  title="Download offline copy"
                >
                  <Download size={15} />
                  <span>Save</span>
                </a>
                <button
                  type="button"
                  className="library-reader-close-btn"
                  onClick={() => setActiveReaderBook(null)}
                  title="Close Reader"
                  aria-label="Close reader modal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Body / Embedded PDF Reader */}
            <div className="library-reader-body">
              <iframe
                src={`${activeReaderBook.pdfUrl}#toolbar=1&navpanes=0&scrollbar=1`}
                title={`Reading ${activeReaderBook.title}`}
                className="library-reader-iframe"
              />
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="library-toast">
          <CheckCircle2 size={18} color="#22c55e" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
