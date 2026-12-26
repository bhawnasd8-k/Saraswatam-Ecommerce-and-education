import type { Metadata } from "next";
import { Suspense } from "react";
import InvoiceClient from "./InvoiceClient";

export const metadata: Metadata = {
  title: "Tax Invoice - Saraswatam Publication",
  description: "Official post-purchase tax invoice from Saraswatam Publication",
};

export default function InvoiceRootPage() {
  return (
    <Suspense fallback={<div style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>Loading Tax Invoice...</div>}>
      <InvoiceClient orderId="OD-1650343032-82586" />
    </Suspense>
  );
}
