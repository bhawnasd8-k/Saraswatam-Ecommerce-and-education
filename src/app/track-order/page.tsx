import { Metadata } from "next";
import AccountClient from "@/app/account/AccountClient";

export const metadata: Metadata = {
  title: "Track Order | Saraswatam Educational Bookstore",
  description: "Track the real-time shipping status and timeline of your Saraswatam order.",
};

export default function TrackOrderPage() {
  return <AccountClient initialTab="track-order" />;
}