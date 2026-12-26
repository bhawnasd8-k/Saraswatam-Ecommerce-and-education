
import Feature from "@/app/components/feature";
import Banner from "@/app/components/Banner";
import BookCategoriesSection from "./components/Bookcategory";
import ShopSection from "./components/Shopsection";
import CtaBannerSection from "./components/Ctabanner";
import TopRatingBooksSection from "./bookstore/Toprating";
import TopSellingBooksSection from "./components/Topselling";
import FeaturedAuthorSection from "./components/Author";
import AttractionsSection from "./components/Attractions";
import WhyShopWithUs from "./Whyshop";
import TestimonialSection from "./components/Testimonial";
import Countdowndeal from "./components/down";
import PartnerSlider from "./components/Partner";


export default function Home() {
  return (
    <>
      <Banner />
      <Feature />
      <BookCategoriesSection />
      <Countdowndeal />
      <TopSellingBooksSection />
      <CtaBannerSection />
      <PartnerSlider />
      <TestimonialSection />
      <AttractionsSection />
      <FeaturedAuthorSection />

      <WhyShopWithUs />
    </>
  );
}