"use client";
import { useState } from "react";



export default function FilterSidebar() {
    const [activeAccordion, setActiveAccordion] = useState<string | null>("exam");
    const [price, setPrice] = useState(1000);
    

const toggleAccordion = (name: string) => {
  setActiveAccordion((prev) => (prev === name ? null : name));
};
  return (
    <aside className="shop-filter">

      {/* Header */}

      <div className="filter-header">

        <div>
          <h3>Filters</h3>
          <p>Find your perfect book</p>
        </div>

        <button className="reset-btn">
          Reset
        </button>

      </div>

      {/* Search */}

      <div className="search-filter">

        <i className="fa-solid fa-magnifying-glass"></i>

        <input
          type="text"
          placeholder="Search books..."
        />

      </div>

      {/* Exam */}

      <div className="filter-item">

  <button
    className="filter-btn"
    onClick={() => toggleAccordion("exam")}
  >
    <span>
      <i className="fa-solid fa-graduation-cap"></i>
      Exam
    </span>

    <i
      className={`fa-solid ${
        activeAccordion === "exam"
          ? "fa-chevron-up"
          : "fa-chevron-down"
      }`}
    ></i>
  </button>

  <div
    className={`accordion-content ${
      activeAccordion === "exam" ? "show" : ""
    }`}
  >
    <label><input type="checkbox" /> UPSC (245)</label>
    <label><input type="checkbox" /> SSC (180)</label>
    <label><input type="checkbox" /> Railway (125)</label>
    <label><input type="checkbox" /> Banking (140)</label>
    <label><input type="checkbox" /> CTET (95)</label>
  </div>

</div>
      {/* Category */}

    <div className="filter-item">

  <button
    className="filter-btn"
    onClick={() => toggleAccordion("category")}
  >
    <span>
      <i className="fa-solid fa-layer-group"></i>
      Category
    </span>

    <i
      className={`fa-solid ${
        activeAccordion === "category"
          ? "fa-chevron-up"
          : "fa-chevron-down"
      }`}
    ></i>
  </button>

  <div
    className={`accordion-content ${
      activeAccordion === "category" ? "show" : ""
    }`}
  >
    <label><input type="checkbox" /> GK</label>
    <label><input type="checkbox" /> Mathematics</label>
    <label><input type="checkbox" /> Reasoning</label>
    <label><input type="checkbox" /> Science</label>
  </div>

</div>

      {/* Language */}

      <div className="filter-item">

  <button
    className="filter-btn"
    onClick={() => toggleAccordion("language")}
  >
    <span>
      <i className="fa-solid fa-language"></i>
      Language
    </span>

    <i
      className={`fa-solid ${
        activeAccordion === "language"
          ? "fa-chevron-up"
          : "fa-chevron-down"
      }`}
    ></i>
  </button>

  <div
    className={`accordion-content language-scroll ${
      activeAccordion === "language" ? "show" : ""
    }`}
  >
    <label><input type="checkbox" /> Hindi</label>
    <label><input type="checkbox" /> English</label>
    <label><input type="checkbox" /> Sanskrit</label>
    <label><input type="checkbox" /> Marathi</label>
    <label><input type="checkbox" /> Gujarati</label>
    <label><input type="checkbox" /> Tamil</label>
    <label><input type="checkbox" /> Telugu</label>
  </div>

</div>

      {/* Price */}

     <div className="filter-item">

  <button
    className="filter-btn"
    onClick={() => toggleAccordion("price")}
  >
    <span>
      <i className="fa-solid fa-indian-rupee-sign"></i>
      Price
    </span>

    <i
      className={`fa-solid ${
        activeAccordion === "price"
          ? "fa-chevron-up"
          : "fa-chevron-down"
      }`}
    ></i>

  </button>

  <div
    className={`accordion-content ${
      activeAccordion === "price"
        ? "show"
        : ""
    }`}
  >

    <div className="price-slider">

      <input
        type="range"
        min="0"
        max="2000"
        step="50"
        value={price}
        onChange={(e) =>
          setPrice(Number(e.target.value))
        }
      />

    </div>

    <div className="price-values">

      <span>₹0</span>

      <strong>₹{price}</strong>

    </div>

  </div>

</div>

      {/* Rating */}

      <div className="filter-item border-0">

        <button className="filter-btn">

          <span>

            <i className="fa-solid fa-star"></i>

            Rating

          </span>

          <i className="fa-solid fa-chevron-down"></i>

        </button>

      </div>

      <button className="theme-btn w-100 mt-4">

        Apply Filters

      </button>

    </aside>
  );
}