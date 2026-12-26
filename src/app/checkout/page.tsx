import { Metadata } from "next";
import CheckoutClient from "./CheckoutClient";

export const metadata: Metadata = {
  title: "Secure Checkout | Saraswatam Educational Bookstore",
  description: "Complete your order securely on Saraswatam.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
