import Link from "next/link";

export default function Breadcrumb() {
  return (
    <section
      className="bookstore-breadcrumb"
      style={{
        backgroundImage: "url('/img/breadcrumb/bookstore-banner.jpg')",
      }}
    >
      <div className="breadcrumb-overlay"></div>

      <div className="container">
        <div className="breadcrumb-content">

          <span className="breadcrumb-subtitle">
            Explore Our Collection
          </span>

          <h1>Child category</h1>

          <ul className="breadcrumb-list">
            <li>
              <Link href="/">Home</Link>
            </li>

            <li>
              <i className="fa-solid fa-angle-right"></i>
            </li>

            <li>Child category</li>
          </ul>

        </div>
      </div>
    </section>
  );
}