import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to About Us | Saraswatam",
  robots: { index: false, follow: true },
};

export default function AboutRedirect() {
  return <ClientRedirect to="/about-us" />;
}
