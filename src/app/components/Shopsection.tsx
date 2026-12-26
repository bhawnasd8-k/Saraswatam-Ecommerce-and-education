"use client";

import Link from "next/link";

const books = [
  {
    id: 1,
    category: "Design Low Book",
    title: "Flovely and Unicom Erna",
    price: "$30.00",
    oldPrice: "$39.99",
    author: "Albert",
    image: "/img/book/01.png",
    authorImage: "/img/testimonial/client-1.png",
  },
  {
    id: 2,
    category: "Design Low Book",
    title: "Flovely and Unicom Erna",
    price: "$30.00",
    oldPrice: "$39.99",
    author: "Albert",
    image: "/img/book/01.png",
    authorImage: "/img/testimonial/client-1.png",
  },
  {
    id: 3,
    category: "Design Low Book",
    title: "Flovely and Unicom Erna",
    price: "$30.00",
    oldPrice: "$39.99",
    author: "Albert",
    image: "/img/book/01.png",
    authorImage: "/img/testimonial/client-1.png",
  },
    {
    id: 4,
    category: "Design Low Book",
    title: "Flovely and Unicom Erna",
    price: "$30.00",
    oldPrice: "$39.99",
    author: "Albert",
    image: "/img/book/01.png",
    authorImage: "/img/testimonial/client-1.png",
  },
];

export default function ShopSection() {
  return (
    <section className="shop-section section-padding fix">
      <div className="container">

        <div className="section-title-area">
          <div
            className="section-title mb- wow fadeInUp"
            data-wow-delay=".3s"
          >
            <h2>Today&apos;s Offer For You</h2>
          </div>

          <a
            href="#"
            className="theme-btn transparent-btn wow fadeInUp"
            data-wow-delay=".5s"
          >
            Explore More{" "}
            <i className="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>

        <div className="book-shop-wrapper">

          {books.map((book) => (
            <div
              className="shop-box-items style-2"
              key={book.id}
            >
              <div className="book-thumb center">

                <a href="shop">
                  <img src={book.image} alt="img" />
                </a>

                <button type="button" className="book-card-wishlist-btn" aria-label="Add to wishlist"><i className="fa-regular fa-heart"></i></button>

              </div>

              <div className="shop-content">

                <h5>{book.category}</h5>

                <h3>
                  <a href="#">
                    {book.title}
                  </a>
                </h3>

                <ul className="price-list">
                  <li>{book.price}</li>
                  <li>
                    <del>{book.oldPrice}</del>
                  </li>
                </ul>

                <ul className="author-post">

                  <li className="authot-list">
                    <span className="thumb">
                      <img
                        src={book.authorImage}
                        alt="img"
                      />
                    </span>

                    <span className="content">
                      (Author) {book.author}
                    </span>
                  </li>

                  <li className="star">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-regular fa-star"></i>
                  </li>

                </ul>
              </div>

              <div className="shop-button">
                <a
                  href="#"
                  className="theme-btn"
                >
                  <i className="fa-solid fa-basket-shopping"></i>{" "}
                  Add To Cart
                </a>
              </div>
            </div>
          ))}

          {/* CTA BOX */}
          <div className="cta-shop-box">

            <h2
              className="wow fadeInUp"
              data-wow-delay=".2s"
            >
              Find Your Next Books!
            </h2>

            <h6
              className="wow fadeInUp"
              data-wow-delay=".4s"
            >
              And get your 25% discount now!
            </h6>

            <a
              href="#"
              className="theme-btn white-bg wow fadeInUp"
              data-wow-delay=".6s"
            >
              Shop Now{" "}
              <i className="fa-solid fa-arrow-right-long"></i>
            </a>

            <div className="girl-shape">
              <img
                src="/img/girl-shape.png"
                alt="shape-img"
              />
            </div>

            <div className="circle-shape">
              <img
                src="/img/circle-shape.png"
                alt="shape-img"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}