import { Metadata } from "next";
import AccountClient from "../AccountClient";

export const metadata: Metadata = {
  title: "User Details & Profile | Saraswatam",
  description: "View and edit your profile photo, full name, email address, contact number and primary address.",
};

export default function UserDetailsPage() {
  return <AccountClient initialTab="profile" />;
}

