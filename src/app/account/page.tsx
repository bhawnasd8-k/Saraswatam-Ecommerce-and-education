import { Metadata } from "next";
import AccountClient from "./AccountClient";

export const metadata: Metadata = {
  title: "My Account | Saraswatam Educational Bookstore",
  description: "Manage your orders, books, wishlist and learning activities from your dashboard.",
};

export default function AccountPage() {
  return <AccountClient />;
}
