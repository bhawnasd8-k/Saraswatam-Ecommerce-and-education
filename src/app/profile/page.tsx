import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to Account Profile | Saraswatam",
  robots: { index: false, follow: true },
};

export default function ProfileRedirect() {
  return <ClientRedirect to="/account" />;
}
