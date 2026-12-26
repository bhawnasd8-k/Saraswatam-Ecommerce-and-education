import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to Downloads | Saraswatam",
  robots: { index: false, follow: true },
};

export default function DownloadRedirect() {
  return <ClientRedirect to="/downloads" />;
}
