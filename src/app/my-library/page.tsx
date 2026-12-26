import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to My Library | Saraswatam",
  robots: { index: false, follow: true },
};

export default function MyLibraryRedirect() {
  return <ClientRedirect to="/account/library" />;
}
