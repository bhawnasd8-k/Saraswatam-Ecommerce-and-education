import { Metadata } from "next";
import AccountClient from "../AccountClient";

export const metadata: Metadata = {
  title: "My DIGITAL BOOK | Saraswatam Account",
  description: "Access your purchased e-books, study materials and digital PDFs.",
};

export default function AccountDownloadsPage() {
  return <AccountClient initialTab="downloads" />;
}
