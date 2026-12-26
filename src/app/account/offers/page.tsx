import { Metadata } from "next";
import AccountClient from "../AccountClient";

export const metadata: Metadata = {
  title: "My Offers & Coupons | Saraswatam",
  description: "View and apply your exclusive discount offers and promo codes.",
};

export default function OffersPage() {
  return <AccountClient initialTab="offers" />;
}

