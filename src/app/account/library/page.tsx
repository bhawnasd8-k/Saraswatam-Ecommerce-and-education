import { Metadata } from "next";
import AccountClient from "../AccountClient";

export const metadata: Metadata = {
  title: "My Library | Saraswatam",
  description: "Access your purchased digital books anytime, anywhere.",
};

export default function AccountLibraryPage() {
  return <AccountClient initialTab="library" />;
}

