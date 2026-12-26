import { Metadata } from "next";
import AccountClient from "../account/AccountClient";

export const metadata: Metadata = {
  title: "Dashboard | Saraswatam Educational Bookstore",
  description: "Manage your orders, books, wishlist and learning activities from your dashboard.",
};

export default function DashboardPage() {
  return <AccountClient />;
}
