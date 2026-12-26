import React from "react";
import { Metadata } from "next";
import RegistrationPageClient from "@/app/components/registration/RegistrationPageClient";

export const metadata: Metadata = {
  title: "Teacher Registration | Saraswatam",
  description:
    "Register as a teacher on Saraswatam to connect with thousands of students across India.",
};

export default function RegisterTeacherPage() {
  return <RegistrationPageClient initialType="teacher" />;
}
