"use client";

const categories = [
  {
    name: "Bal Sahitya",
    count: 124,
  },
  {
    name: "Sanskrit",
    count: 82,
  },
  {
    name: "Hindi",
    count: 65,
  },
  {
    name: "Ayurveda",
    count: 54,
  },
  {
    name: "Vedas",
    count: 37,
  },
   {
    name: "Sanskrit",
    count: 82,
  },
  {
    name: "Hindi",
    count: 65,
  },
  {
    name: "Ayurveda",
    count: 54,
  },
  {
    name: "Vedas",
    count: 37,
  },
];

const languages = [
  {
    name: "Hindi",
    count: 120,
  },
  {
    name: "English",
    count: 54,
  },
  {
    name: "Sanskrit",
    count: 38,
  },
    {
    name: "Hindi",
    count: 120,
  },
  {
    name: "English",
    count: 54,
  },
  {
    name: "Sanskrit",
    count: 38,
  },
    {
    name: "Sanskrit",
    count: 38,
  },
    {
    name: "Hindi",
    count: 120,
  },
  {
    name: "English",
    count: 54,
  },
  {
    name: "Sanskrit",
    count: 38,
  },

];

const authors = [
  {
    name: "Kalidas",
    count: 42,
  },
  {
    name: "Valmiki",
    count: 31,
  },
  {
    name: "Ved Vyasa",
    count: 28,
  },
  {
    name: "Bhavabhuti",
    count: 18,
  },
  {
    name: "Banabhatta",
    count: 15,
  },
  {
    name: "Chanakya",
    count: 24,
  },
  {
    name: "Patanjali",
    count: 19,
  },
  {
    name: "Panini",
    count: 21,
  },
];

const publications = [
  {
    name: "Chaukhamba Publications",
    count: 52,
  },
  {
    name: "Motilal Banarsidass",
    count: 34,
  },
  {
    name: "Gita Press",
    count: 48,
  },
  {
    name: "Sanskrit Bharati",
    count: 21,
  },
  {
    name: "NCERT",
    count: 17,
  },
  {
    name: "Rajkamal Prakashan",
    count: 28,
  },
  {
    name: "Oxford University Press",
    count: 13,
  },
  {
    name: "Arihant Publications",
    count: 19,
  },
];
export default function Sidebar() {
  return (
    <aside className="shop-sidebar">

      {/* Search */}

      <div className="filter-box">

        <h4>Search</h4>

        <div className="search-filter">

          <input
            type="text"
            placeholder="Search books..."
          />

          <button>

            <i className="fa-solid fa-magnifying-glass"></i>

          </button>

        </div>

      </div>

         {/* Price */}

  

<div className="filter-box">

    <div className="filter-title">
        <h4>Price</h4>
    </div>

    <div className="price-filter-box">

        <div className="price-input-group">

            <span>Min (₹)</span>

            <input
                type="number"
                placeholder="0"
                defaultValue={0}
            />

        </div>

        <div className="price-input-group">

            <span>Max (₹)</span>

            <input
                type="number"
                placeholder="2000"
                defaultValue={2000}
            />

        </div>

    </div>

    <button className="price-btn">
        Apply Price
    </button>

</div>

      {/* Category */}

     <div className="filter-box">

    <div className="filter-title">
        <h4>Categories</h4>
    </div>

    <div className="category-search">

        <input
            type="text"
            placeholder="Search Category..."
        />

    </div>

    <div className="category-scroll">

        {categories.map((item,index)=>(

            <label
                key={index}
                className="checkbox-item"
            >

                <input type="checkbox"/>

                <span>{item.name}</span>

                <small>({item.count})</small>

            </label>

        ))}

    </div>

</div>


{/* Author */}

<div className="filter-box">

    <div className="filter-title">
        <h4>Authors</h4>
    </div>

    <div className="category-search">

        <input
            type="text"
            placeholder="Search Author..."
        />

    </div>

    <div className="category-scroll">

        {authors.map((item, index) => (

            <label
                key={index}
                className="checkbox-item"
            >

                <input type="checkbox" />

                <span>{item.name}</span>

                <small>({item.count})</small>

            </label>

        ))}

    </div>

</div>


{/* Publications */}

<div className="filter-box">

    <div className="filter-title">
        <h4>Publications</h4>
    </div>

    <div className="category-search">

        <input
            type="text"
            placeholder="Search Publication..."
        />

    </div>

    <div className="category-scroll">

        {publications.map((item, index) => (

            <label
                key={index}
                className="checkbox-item"
            >

                <input type="checkbox" />

                <span>{item.name}</span>

                <small>({item.count})</small>

            </label>

        ))}

    </div>

</div>
   

      {/* Language */}
<div className="filter-box">

    <div className="filter-title">
        <h4>Language</h4>
    </div>

    <div className="language-scroll">

        {languages.map((item, index) => (

            <label key={index} className="checkbox-item">

                <input type="checkbox" />

                <span>{item.name}</span>

                <small>({item.count})</small>

            </label>

        ))}

    </div>

</div>

      {/* Rating */}

      {/* <div className="filter-box">

        <h4>Customer Rating</h4>

        <label className="rating-item">

          <input type="radio" name="rating"/>

          ⭐⭐⭐⭐⭐

        </label>

        <label className="rating-item">

          <input type="radio" name="rating"/>

          ⭐⭐⭐⭐ & Up

        </label>

        <label className="rating-item">

          <input type="radio" name="rating"/>

          ⭐⭐⭐ & Up

        </label>

      </div> */}

      {/* Availability */}
{/* 
      <div className="filter-box">

        <h4>Availability</h4>

        <label className="checkbox-item">

          <input type="checkbox"/>

          <span>In Stock</span>

        </label>

        <label className="checkbox-item">

          <input type="checkbox"/>

          <span>Out Of Stock</span>

        </label>

      </div> */}

      <button className="theme-btn w-100">

        Apply Filters

      </button>

      <button className="reset-btn">

        Reset Filters

      </button>

    </aside>
  );
}