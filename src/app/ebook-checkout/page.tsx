import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to E-Book Checkout | Saraswatam",
  robots: { index: false, follow: true },
};

export default function EbookCheckoutRedirect() {
  return <ClientRedirect to="/ebooks/checkout" />;
}
