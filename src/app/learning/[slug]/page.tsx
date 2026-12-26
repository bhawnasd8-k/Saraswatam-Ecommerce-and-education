import { Metadata } from "next";
import CourseDetailPage from "@/app/components/course-detail/CourseDetailPage";

export const metadata: Metadata = {
  title: "Competitive Exam Master Book - Course Detail | Sarwatam",
  description:
    "Comprehensive preparation course for competitive exams including Quantitative Aptitude, Reasoning, English, and General Awareness.",
};

export async function generateStaticParams() {
  return [
    { slug: "master-book" },
    { slug: "gk-current-affairs" },
    { slug: "mathematics" },
    { slug: "reasoning" },
    { slug: "english" },
    { slug: "previous-year-papers" },
    { slug: "competitive-exam-master-book" },
  ];
}

interface PageProps {
  params?: Promise<{ slug: string }>;
}

export default async function LearningCourseDetailPage({ params }: PageProps) {
  const resolvedParams = params ? await params : undefined;
  return <CourseDetailPage slug={resolvedParams?.slug} />;
}

