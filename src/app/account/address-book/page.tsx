import { Metadata } from "next";
import AccountClient from "../AccountClient";

export const metadata: Metadata = {
  title: "Address Book | Saraswatam Account",
  description: "Manage your saved delivery and billing addresses.",
};

export default function AddressBookPage() {
  return <AccountClient initialTab="address-book" />;
}
