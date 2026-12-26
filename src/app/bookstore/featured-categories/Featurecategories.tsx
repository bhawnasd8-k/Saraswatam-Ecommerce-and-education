import { categories } from "../categories";
import Image from "next/image";
import Link from "next/link";

export default function FeaturedCategories() {
  return (
    <section id="bookcategories" className="featured-categories section-space p-3">
      <div className="container">
        <div className="section-title center">
          <span className="sub-heading">Browse Collection</span>
          <h2>Featured Categories</h2>

          <div className="title-divider">
            <span></span>
            <i className="dot"></i>
            <span></span>
          </div>

          <p>
            Discover a thoughtfully curated collection of books across various
            categories, from timeless classics to modern publications, designed for
            readers, students, and knowledge seekers.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((item) => (
            <div className="category-card" key={item.id}>
              <div className="category-image">
                <Link href="/shop">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={400}
                    height={300}
                    className="category-image"
                    style={{ objectFit: "cover" }}
                  />
                </Link>
              </div>

              <div className="category-content">
                <h4>{item.name}</h4>
                <span>{item.books} Books</span>
                <Link href="/shop" className="text-decoration-none">
                  Explore →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
