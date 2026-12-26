"use client";

import { useState } from "react";

export default function Pagination() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5;

  return (
    <section className="book-pagination section-padding">
      <div className="container">
        <div className="pagination-wrapper">
          <div className="page-info">
            Showing <strong>1–12</strong> of <strong>96</strong> Books
          </div>

          <div className="pagination-box">
            <button
              className="nav-btn"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              aria-label="Previous Page"
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>

            {[1, 2, 3, 4, 5].map((page) => (
              <button
                key={page}
                className={`page page-${page} ${currentPage === page ? "active" : ""}`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}

            <button
              className="nav-btn"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              aria-label="Next Page"
            >
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}