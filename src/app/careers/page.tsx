import { Metadata } from "next";
import CareersClient from "./CareersClient";

export const metadata: Metadata = {
  title: "Careers & Join Our Team | Saraswatam Educational Bookstore",
  description: "Explore career opportunities, job openings, and work culture at Saraswatam. Build your career with India's leading educational and literature bookstore.",
};

export default function CareersPage() {
  return <CareersClient />;
}
