import { categories } from "../categories";

export default function BookCategories() {
  return (
    <section id="bookcategories" className="book-categories">
      <div className="container">
        <div className="section-title">
          <span className="small-title">Browse Collection</span>
          <h2>Shop By Categories</h2>
          <p>
            Discover books from every category carefully curated for students,
            teachers and readers.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <div className="category-card" key={category.id}>
              <div className="category-image">
                <img src={category.image} alt={category.name || "Book Category"} />
              </div>
              <div className="category-content">
                <h4>{category.name}</h4>
                <span>{category.books} Books</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
