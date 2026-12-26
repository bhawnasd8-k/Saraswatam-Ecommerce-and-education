import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to E-Books | Saraswatam",
  robots: { index: false, follow: true },
};

export default function EBookHyphenRedirect() {
  return <ClientRedirect to="/ebooks" />;
}
