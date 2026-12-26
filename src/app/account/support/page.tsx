import { Metadata } from "next";
import AccountClient from "../AccountClient";

export const metadata: Metadata = {
  title: "Customer Support & Helpdesk | Saraswatam",
  description: "Contact Saraswatam customer support via mobile phone, email, WhatsApp, or visit our office.",
};

export default function SupportPage() {
  return <AccountClient initialTab="support" />;
}

