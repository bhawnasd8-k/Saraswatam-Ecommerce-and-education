export interface GalleryItem {
  id: string;
  title: string;
  category: "Events" | "Classes" | "Students" | "Teachers" | "Seminars" | "Workshops" | "Achievements";
  image: string;
  aspect: "normal" | "tall" | "wide";
  description?: string;
  date?: string;
}

export interface FeaturedMomentItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  photosCount: number;
}

export interface MomentInspireItem {
  id: string;
  title: string;
  category: string;
  image: string;
  duration?: string;
}

export const GALLERY_CATEGORIES = [
  "All",
  "Events",
  "Classes",
  "Students",
  "Teachers",
  "Seminars",
  "Workshops",
  "Achievements",
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Library Section & Book Stacks",
    category: "Events",
    image: "/img/libs-img/g1.png",
    aspect: "normal",
    date: "March 2026",
  },
  {
    id: "gal-2",
    title: "Book Inventory & Storage Area",
    category: "Classes",
    image: "/img/libs-img/g2.png",
    aspect: "normal",
    date: "February 2026",
  },
  {
    id: "gal-3",
    title: "Founder & Mentors Desk",
    category: "Teachers",
    image: "/img/libs-img/g3.png",
    aspect: "tall",
    date: "January 2026",
  },
  {
    id: "gal-4",
    title: "Store Counter & Learning Material Desk",
    category: "Seminars",
    image: "/img/libs-img/g4.png",
    aspect: "normal",
    date: "March 2026",
  },
  {
    id: "gal-5",
    title: "Staff & Material Preparation Office",
    category: "Achievements",
    image: "/img/libs-img/g5.png",
    aspect: "tall",
    date: "February 2026",
  },
  {
    id: "gal-6",
    title: "Main Bookstore Archive & Collections",
    category: "Workshops",
    image: "/img/libs-img/g6.png",
    aspect: "normal",
    date: "January 2026",
  },
  {
    id: "gal-7",
    title: "Educational Books Shelf & Reading Room",
    category: "Students",
    image: "/img/libs-img/g1.png",
    aspect: "normal",
    date: "February 2026",
  },
  {
    id: "gal-8",
    title: "Saraswatam Reading & Storage Section",
    category: "Events",
    image: "/img/libs-img/g2.png",
    aspect: "normal",
    date: "February 2026",
  },
  {
    id: "gal-9",
    title: "Faculty Desk & Guidance Area",
    category: "Teachers",
    image: "/img/libs-img/g3.png",
    aspect: "wide",
    date: "March 2026",
  },
  {
    id: "gal-10",
    title: "Learning Resource Distribution Desk",
    category: "Classes",
    image: "/img/libs-img/g4.png",
    aspect: "normal",
    date: "January 2026",
  },
  {
    id: "gal-11",
    title: "Publication & Sorting Workshop",
    category: "Workshops",
    image: "/img/libs-img/g5.png",
    aspect: "normal",
    date: "February 2026",
  },
  {
    id: "gal-12",
    title: "Comprehensive Bookstore Archive",
    category: "Achievements",
    image: "/img/libs-img/g6.png",
    aspect: "normal",
    date: "March 2026",
  },
];

export const FEATURED_MOMENTS: FeaturedMomentItem[] = [
  {
    id: "feat-mom-1",
    title: "Saraswatam Learning & Storage Spaces",
    category: "Events",
    description: "Our dedicated library and inventory spaces supporting thousands of learners.",
    image: "/img/libs-img/g1.png",
    photosCount: 24,
  },
  {
    id: "feat-mom-2",
    title: "Mentorship & Academic Guidance",
    category: "Achievements",
    description: "Personalized mentorship and administrative excellence in action.",
    image: "/img/libs-img/g3.png",
    photosCount: 36,
  },
  {
    id: "feat-mom-3",
    title: "Resource Management & Fulfillment",
    category: "Students",
    description: "Ensuring top-quality book printing, packaging and distribution.",
    image: "/img/libs-img/g4.png",
    photosCount: 18,
  },
];

export const GALLERY_HIGHLIGHTS = [
  {
    id: "stat-1",
    number: "100+",
    label: "Events",
    iconName: "events",
  },
  {
    id: "stat-2",
    number: "50K+",
    label: "Students",
    iconName: "students",
  },
  {
    id: "stat-3",
    number: "100+",
    label: "Teachers",
    iconName: "teachers",
  },
  {
    id: "stat-4",
    number: "10+",
    label: "Years of Learning",
    iconName: "years",
  },
];

export const MOMENTS_INSPIRE: MomentInspireItem[] = [
  {
    id: "inspire-1",
    title: "Saraswatam Campus Operations",
    category: "Classes",
    image: "/img/libs-img/g2.png",
    duration: "3:45 mins",
  },
  {
    id: "inspire-2",
    title: "Resource Distribution Center",
    category: "Activities",
    image: "/img/libs-img/g5.png",
    duration: "4:20 mins",
  },
];
