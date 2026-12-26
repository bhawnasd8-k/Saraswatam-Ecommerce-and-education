import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to Account Details | Saraswatam",
  robots: { index: false, follow: true },
};

export default function UserDetailsRedirect() {
  return <ClientRedirect to="/account" />;
}
