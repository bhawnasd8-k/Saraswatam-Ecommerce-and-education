import React from "react";
import { Metadata } from "next";
import TeacherProfileClient from "@/app/components/teachers/TeacherProfileClient";
import { TEACHERS_DATA } from "@/app/components/teachers/teachersData";

export const metadata: Metadata = {
  title: "Pranab Das - Teacher Profile | Saraswatam",
  description:
    "Pranab Das is an AI strategy and transformation leader with 20+ years of experience helping enterprises build and scale technology-driven businesses.",
};

export function generateStaticParams() {
  const ids = TEACHERS_DATA.map((t) => ({ id: t.id }));
  // Ensure teacher-8 is included even if it was dynamic
  if (!ids.some((item) => item.id === "teacher-8")) {
    ids.push({ id: "teacher-8" });
  }
  return ids;
}

interface PageProps {
  params: {
    id: string;
  };
}

export default function TeacherProfilePage({ params }: PageProps) {
  return <TeacherProfileClient id={params.id} />;
}

