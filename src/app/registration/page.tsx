import React from "react";
import { Metadata } from "next";
import RegistrationPageClient from "@/app/components/registration/RegistrationPageClient";

export const metadata: Metadata = {
  title: "Registration | Saraswatam",
  description:
    "Join Saraswatam as a teacher or student and start your learning journey.",
};

export default function RegistrationPage() {
  return <RegistrationPageClient />;
}
