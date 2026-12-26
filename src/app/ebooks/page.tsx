import { Metadata } from "next";
import EbooksPageClient from "../components/ebooks/EbooksPageClient";

export const metadata: Metadata = {
  title: "E-Books & Digital Library | Saraswatam",
  description:
    "Explore quality digital books, study materials and exam preparation e-books anytime, anywhere on Saraswatam.",
};

export default function EbooksPage() {
  return <EbooksPageClient />;
}
