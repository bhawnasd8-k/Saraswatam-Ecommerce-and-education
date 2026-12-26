import type { Metadata } from "next";
import InvoiceClient from "../InvoiceClient";

export const metadata: Metadata = {
  title: "Tax Invoice - Saraswatam Publication",
  description: "Official post-purchase tax invoice from Saraswatam Publication",
};

export function generateStaticParams() {
  return [
    { orderId: "OD-1650343032-82586" },
    { orderId: "SW12345678" },
    { orderId: "SW12345677" },
    { orderId: "SW12345676" },
    { orderId: "default" },
  ];
}

interface PageProps {
  params: Promise<{ orderId: string }>;
}

export default async function InvoicePage({ params }: PageProps) {
  const resolved = await params;
  const decodedOrderId = decodeURIComponent(resolved?.orderId || "OD-1650343032-82586");
  return <InvoiceClient orderId={decodedOrderId} />;
}
