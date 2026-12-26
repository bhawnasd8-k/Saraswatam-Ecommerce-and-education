import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to Teachers Near You | Saraswatam",
  robots: { index: false, follow: true },
};

export default function TeachersRedirect() {
  return <ClientRedirect to="/teachers-near-you" />;
}
