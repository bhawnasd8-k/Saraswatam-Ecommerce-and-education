import { Metadata } from "next";
import WishlistPageClient from "./WishlistPageClient";

export const metadata: Metadata = {
  title: "My Wishlist | Saraswatam Educational Bookstore",
  description:
    "View your saved books, educational resources, and MCQ study materials. Easily add them to your cart or manage your favorites.",
};

export default function WishlistPage() {
  return <WishlistPageClient embedded={false} />;
}
