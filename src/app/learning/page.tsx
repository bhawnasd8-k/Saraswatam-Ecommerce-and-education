import { Metadata } from "next";
import CourseDetailPage from "@/app/components/course-detail/CourseDetailPage";

export const metadata: Metadata = {
  title: "Course Detail - Learn Free | Sarwatam",
  description:
    "Comprehensive preparation course for competitive exams including Quantitative Aptitude, Reasoning, English, and General Awareness.",
};

export default function LearningIndexPage() {
  return <CourseDetailPage />;
}
