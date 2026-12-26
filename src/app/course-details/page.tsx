import type { Metadata } from "next";
import CourseDetailPage from "@/app/components/course-detail/CourseDetailPage";

export const metadata: Metadata = {
  title: "Competitive Exam Master Book - Course Detail | Saraswatam",
  description:
    "Comprehensive competitive exam preparation course with structured lessons in Quantitative Aptitude, Reasoning, English, and General Awareness.",
};

export default function CourseDetailsPluralRoute() {
  return <CourseDetailPage />;
}
