"use client";

export default function Toolbar() {
  return (
    <div className="shop-toolbar">

      <div className="toolbar-left">

        {/* Mobile Filter Button */}
        <button
          className="filter-btn d-lg-none"
          data-bs-toggle="offcanvas"
          data-bs-target="#shopFilter"
        >

          <i className="fa-solid fa-sliders"></i>

          Filter

        </button>

        <p>
          Showing <strong>1–12</strong> of <strong>96</strong> Books
        </p>

      </div>

      <div className="toolbar-right">

        <div className="sort-box">

          <select>
            <option>Default Sorting</option>
            <option>Newest First</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Best Selling</option>
            <option>Top Rated</option>
          </select>

        </div>

        <div className="view-mode">

          <button className="active">
            <i className="fa-solid fa-grip"></i>
          </button>

          <button>
            <i className="fa-solid fa-list"></i>
          </button>

        </div>

      </div>

    </div>
  );
}