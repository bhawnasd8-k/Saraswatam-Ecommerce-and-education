import type { Metadata } from "next";
import ClientRedirect from "@/app/components/common/ClientRedirect";

export const metadata: Metadata = {
  title: "Redirecting to Course Details | Saraswatam",
  robots: { index: false, follow: true },
};

export default function CourseDetailRedirect() {
  return <ClientRedirect to="/course-details" />;
}
