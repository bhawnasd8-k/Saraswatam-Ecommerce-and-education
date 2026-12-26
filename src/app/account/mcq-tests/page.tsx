import { Metadata } from "next";
import AccountClient from "../AccountClient";

export const metadata: Metadata = {
  title: "My MCQ Test Series | Saraswatam Account",
  description: "Access your purchased online MCQ test series and practice exams.",
};

export default function AccountMcqTestsPage() {
  return <AccountClient initialTab="mcq-tests" />;
}
