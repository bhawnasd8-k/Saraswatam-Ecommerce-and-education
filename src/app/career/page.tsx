import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to Careers | Saraswatam",
  robots: { index: false, follow: true },
};

export default function CareerRedirect() {
  return <ClientRedirect to="/careers" />;
}
