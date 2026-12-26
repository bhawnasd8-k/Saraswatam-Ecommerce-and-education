import React from "react";
import TeachersPageClient from "@/app/components/teachers/TeachersPageClient";

export const metadata = {
  title: "Teachers Near You | Saraswatam",
  description:
    "Connect with experienced and verified teachers near you. Browse profiles, compare ratings, teaching mode (Online & Offline), and book demo classes.",
};

export default function Page() {
  return <TeachersPageClient />;
}
