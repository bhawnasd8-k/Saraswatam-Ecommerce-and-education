import React from "react";
import { Metadata } from "next";
import RegistrationPageClient from "@/app/components/registration/RegistrationPageClient";

export const metadata: Metadata = {
  title: "Student Registration | Saraswatam",
  description:
    "Register as a student on Saraswatam to access verified teachers and quality education.",
};

export default function RegisterStudentPage() {
  return <RegistrationPageClient initialType="student" />;
}
