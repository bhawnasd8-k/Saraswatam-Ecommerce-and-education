import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to Purchase History | Saraswatam",
  robots: { index: false, follow: true },
};

export default function OrdersRedirect() {
  return <ClientRedirect to="/account/purchase-history" />;
}
