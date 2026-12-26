import { Metadata } from "next";
import AccountClient from "../AccountClient";

export const metadata: Metadata = {
  title: "Purchase History | Saraswatam",
  description: "View all your past purchases of books, e-books, and test series.",
};

export default function PurchaseHistoryPage() {
  return <AccountClient initialTab="purchase-history" />;
}

