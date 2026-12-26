import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to All Categories | Saraswatam",
  robots: { index: false, follow: true },
};

export default function AllCategoriesUnderscoreRedirect() {
  return <ClientRedirect to="/all-categories" />;
}
