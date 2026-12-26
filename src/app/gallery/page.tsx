import { Metadata } from "next";
import GalleryPageClient from "../components/gallery/GalleryPageClient";

export const metadata: Metadata = {
  title: "Photo Gallery | Saraswatam Memories & Moments",
  description:
    "Explore memorable moments from our classrooms, events, workshops, seminars, and student achievements at Saraswatam.",
};

export default function GalleryPage() {
  return <GalleryPageClient />;
}