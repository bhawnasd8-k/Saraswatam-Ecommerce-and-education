import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to My Orders | Saraswatam",
  robots: { index: false, follow: true },
};

export default function MyOrdersRedirect() {
  return <ClientRedirect to="/account/purchase-history" />;
}
