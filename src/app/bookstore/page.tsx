import "./page.css";

import BookStoreHero from "./BookStoreHero";
import FeaturedCategories from "./featured-categories/Featurecategories";
import TopRatingBooksSection from "./Toprating";
import Countdowndeal from "../components/down";
import Pagination from "./pagination/Pagination";

export default function BookStore() {
  return (
    <>
      <BookStoreHero />
      <Countdowndeal />
      <TopRatingBooksSection />
      <FeaturedCategories />
      <Pagination />
    </>
  );
}
