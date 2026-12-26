import { Metadata } from "next";
import { Suspense } from "react";
import EbookCheckoutClient from "@/app/ebook-checkout/EbookCheckoutClient";

export const metadata: Metadata = {
  title: "Secure E-Book Checkout | Saraswatam Educational Bookstore",
  description: "Complete your digital e-book order securely on Saraswatam with instant access.",
};

export default function EbookCheckoutPage() {
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <p style={{ color: "#de9443", fontWeight: 600 }}>Loading E-Book Checkout...</p>
        </div>
      }
    >
      <EbookCheckoutClient />
    </Suspense>
  );
}
