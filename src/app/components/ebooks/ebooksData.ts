export interface EbookItem {
  id: string;
  title: string;
  category: string;
  exam: string;
  language: "English" | "Hindi" | "Bilingual";
  description: string;
  originalPrice: number;
  price: number;
  discount: string;
  rating: number;
  reviewsCount: number;
  coverColor: "navy" | "teal" | "blue" | "purple" | "maroon" | "indigo";
  coverIcon: "exam" | "gk" | "math" | "reasoning" | "english" | "pyq";
  isFree?: boolean;
  fileSize?: string;
  pages?: number;
  previewUrl: string;
  buyUrl: string;
  downloadUrl?: string;
}

export interface EbookFeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: "anywhere" | "instant" | "exam" | "affordable";
}

export interface EbookCategoryItem {
  id: string;
  name: string;
  count: string;
  iconName: "exam" | "school" | "college" | "math" | "science" | "english" | "gk" | "current";
}

export interface EbookStepItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  iconName: "choose" | "purchase" | "access" | "learn";
}

export interface EbookTestimonialItem {
  id: string;
  name: string;
  roleLocation: string;
  avatarUrl: string;
  rating: number;
  comment: string;
}

export interface EbookFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const EBOOK_FEATURES: EbookFeatureItem[] = [
  {
    id: "feat-1",
    number: "01",
    title: "Learn Anywhere",
    description: "Study anytime and from any device.",
    iconName: "anywhere",
  },
  {
    id: "feat-2",
    number: "02",
    title: "Instant Access",
    description: "Get access to your e-books instantly.",
    iconName: "instant",
  },
  {
    id: "feat-3",
    number: "03",
    title: "Exam Ready",
    description: "Prepare with focused study material.",
    iconName: "exam",
  },
  {
    id: "feat-4",
    number: "04",
    title: "Affordable Learning",
    description: "Quality digital resources at affordable prices.",
    iconName: "affordable",
  },
];

export const FEATURED_EBOOKS: EbookItem[] = [
  {
    id: "ebook-1",
    title: "Competitive Exam Master Guide",
    category: "Competitive Exams",
    exam: "SSC",
    language: "Bilingual",
    description: "Complete guide for all major competitive exams with practice questions and solutions.",
    originalPrice: 299,
    price: 199,
    discount: "33% OFF",
    rating: 4.8,
    reviewsCount: 120,
    coverColor: "navy",
    coverIcon: "exam",
    previewUrl: "/preview/ebook-1",
    buyUrl: "/ebooks/checkout?ebook=1",
  },
  {
    id: "ebook-2",
    title: "General Knowledge & Current Affairs",
    category: "General Knowledge",
    exam: "UPSC",
    language: "Hindi",
    description: "Stay updated with the latest current affairs and important GK for all exams.",
    originalPrice: 249,
    price: 149,
    discount: "40% OFF",
    rating: 4.7,
    reviewsCount: 98,
    coverColor: "teal",
    coverIcon: "gk",
    previewUrl: "/preview/ebook-2",
    buyUrl: "/ebooks/checkout?ebook=2",
  },
  {
    id: "ebook-3",
    title: "Mathematics Practice E-Book",
    category: "Mathematics",
    exam: "Banking",
    language: "English",
    description: "Concepts, formulas and practice questions for better exam preparation.",
    originalPrice: 199,
    price: 129,
    discount: "35% OFF",
    rating: 4.6,
    reviewsCount: 84,
    coverColor: "blue",
    coverIcon: "math",
    previewUrl: "/preview/ebook-3",
    buyUrl: "/ebooks/checkout?ebook=3",
  },
  {
    id: "ebook-4",
    title: "Reasoning Practice Guide",
    category: "Reasoning",
    exam: "Railway",
    language: "Bilingual",
    description: "Improve your logical thinking and problem-solving skills with step-by-step solutions.",
    originalPrice: 249,
    price: 149,
    discount: "40% OFF",
    rating: 4.9,
    reviewsCount: 142,
    coverColor: "purple",
    coverIcon: "reasoning",
    previewUrl: "/preview/ebook-4",
    buyUrl: "/ebooks/checkout?ebook=4",
  },
  {
    id: "ebook-5",
    title: "English Preparation Guide",
    category: "English",
    exam: "Teaching",
    language: "English",
    description: "Build your vocabulary, grammar rules, comprehension and communication skills.",
    originalPrice: 149,
    price: 99,
    discount: "33% OFF",
    rating: 4.8,
    reviewsCount: 110,
    coverColor: "maroon",
    coverIcon: "english",
    previewUrl: "/preview/ebook-5",
    buyUrl: "/ebooks/checkout?ebook=5",
  },
  {
    id: "ebook-6",
    title: "Previous Year Questions Bank",
    category: "Competitive Exams",
    exam: "Defence",
    language: "Hindi",
    description: "Topic-wise previous year questions with detailed step-by-step solutions.",
    originalPrice: 249,
    price: 179,
    discount: "28% OFF",
    rating: 4.7,
    reviewsCount: 95,
    coverColor: "indigo",
    coverIcon: "pyq",
    previewUrl: "/preview/ebook-6",
    buyUrl: "/ebooks/checkout?ebook=6",
  },
  {
    id: "ebook-7",
    title: "Science & Technology Explorer",
    category: "Science",
    exam: "UPSC",
    language: "English",
    description: "Comprehensive coverage of modern physics, chemistry, biology and tech advances.",
    originalPrice: 250,
    price: 169,
    discount: "32% OFF",
    rating: 4.9,
    reviewsCount: 135,
    coverColor: "teal",
    coverIcon: "exam",
    previewUrl: "/preview/ebook-7",
    buyUrl: "/ebooks/checkout?ebook=7",
  },
  {
    id: "ebook-8",
    title: "Indian Polity & Constitution",
    category: "Competitive Exams",
    exam: "SSC",
    language: "Bilingual",
    description: "Articles, amendments and governance concepts summarized for quick revision.",
    originalPrice: 280,
    price: 189,
    discount: "32% OFF",
    rating: 4.8,
    reviewsCount: 160,
    coverColor: "navy",
    coverIcon: "gk",
    previewUrl: "/preview/ebook-8",
    buyUrl: "/ebooks/checkout?ebook=8",
  },
];

export const FREE_EBOOKS: EbookItem[] = [
  {
    id: "free-1",
    title: "Monthly Current Affairs Digest (Sep 2025)",
    category: "Current Affairs",
    exam: "UPSC",
    language: "Bilingual",
    description: "Complete monthly summary of national & international events for exam revision.",
    originalPrice: 0,
    price: 0,
    discount: "FREE",
    rating: 4.9,
    reviewsCount: 230,
    coverColor: "teal",
    coverIcon: "gk",
    isFree: true,
    fileSize: "4.2 MB",
    pages: 64,
    previewUrl: "/preview/free-1",
    buyUrl: "/downloads-1",
    downloadUrl: "/pdf/book.pdf",
  },
  {
    id: "free-2",
    title: "Essential Math Formulas Handbook",
    category: "Mathematics",
    exam: "SSC",
    language: "English",
    description: "Quick reference guide with all essential formulas, shortcuts & tricks.",
    originalPrice: 0,
    price: 0,
    discount: "FREE",
    rating: 4.8,
    reviewsCount: 185,
    coverColor: "blue",
    coverIcon: "math",
    isFree: true,
    fileSize: "3.5 MB",
    pages: 48,
    previewUrl: "/preview/free-2",
    buyUrl: "/downloads-2",
    downloadUrl: "/pdf/book.pdf",
  },
  {
    id: "free-3",
    title: "English Grammar Rules & Vocabulary 1000+",
    category: "English",
    exam: "Banking",
    language: "English",
    description: "1000+ high-frequency vocabulary words and core grammar rules.",
    originalPrice: 0,
    price: 0,
    discount: "FREE",
    rating: 4.9,
    reviewsCount: 310,
    coverColor: "maroon",
    coverIcon: "english",
    isFree: true,
    fileSize: "5.1 MB",
    pages: 82,
    previewUrl: "/preview/free-3",
    buyUrl: "/downloads-3",
    downloadUrl: "/pdf/book.pdf",
  },
];

export const EBOOK_CATEGORIES: EbookCategoryItem[] = [
  { id: "cat-1", name: "Competitive Exams", count: "120+ E-Books", iconName: "exam" },
  { id: "cat-2", name: "School Books", count: "85+ E-Books", iconName: "school" },
  { id: "cat-3", name: "College Books", count: "64+ E-Books", iconName: "college" },
  { id: "cat-4", name: "Mathematics", count: "48+ E-Books", iconName: "math" },
  { id: "cat-5", name: "Science", count: "52+ E-Books", iconName: "science" },
  { id: "cat-6", name: "English", count: "42+ E-Books", iconName: "english" },
  { id: "cat-7", name: "General Knowledge", count: "76+ E-Books", iconName: "gk" },
  { id: "cat-8", name: "Current Affairs", count: "35+ E-Books", iconName: "current" },
];

export const EBOOK_HOW_STEPS: EbookStepItem[] = [
  {
    id: "step-1",
    stepNumber: "01",
    title: "Choose Your E-Book",
    description: "Browse our digital library and select your book.",
    iconName: "choose",
  },
  {
    id: "step-2",
    stepNumber: "02",
    title: "Purchase or Select Free",
    description: "Buy the e-book or choose from our free collection.",
    iconName: "purchase",
  },
  {
    id: "step-3",
    stepNumber: "03",
    title: "Get Instant Access",
    description: "Access your digital book immediately.",
    iconName: "access",
  },
  {
    id: "step-4",
    stepNumber: "04",
    title: "Start Learning",
    description: "Read, practice and learn anywhere.",
    iconName: "learn",
  },
];

export const EBOOK_TESTIMONIALS: EbookTestimonialItem[] = [
  {
    id: "test-1",
    name: "Aman Sharma",
    roleLocation: "SSC Aspirant, Delhi",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    comment:
      "These e-books made my exam preparation much easier. I can study from my phone whenever I have free time!",
  },
  {
    id: "test-2",
    name: "Riya Verma",
    roleLocation: "Bank PO Aspirant, Agra",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    comment:
      "Instant access right after purchase is amazing. The Mathematics e-book formulas helped me clear my speed test.",
  },
  {
    id: "test-3",
    name: "Karan Singh",
    roleLocation: "UPSC Aspirant, Jaipur",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    comment:
      "Free Current Affairs digests are extremely well formatted and accurate. Best resource for competitive exam prep.",
  },
];

export const EBOOK_FAQS: EbookFaqItem[] = [
  {
    id: "faq-1",
    question: "What is an e-book?",
    answer:
      "An e-book (electronic book) is a digital publication containing text and images that can be read on computers, tablets, smartphones, or dedicated e-readers.",
  },
  {
    id: "faq-2",
    question: "How can I purchase an e-book?",
    answer:
      "Simply click the 'Buy E-Book' button on any title, complete the secure checkout process, and your digital book will immediately appear in your personal library.",
  },
  {
    id: "faq-3",
    question: "Can I read e-books on my mobile?",
    answer:
      "Yes! Our e-books are formatted to be responsive and easy to read on smartphones, tablets, laptops, and desktop web browsers.",
  },
  {
    id: "faq-4",
    question: "Are there free e-books available?",
    answer:
      "Yes! We offer a dedicated 'Free E-Books' section featuring study notes, monthly current affairs digests, and formula handbooks available at zero cost.",
  },
  {
    id: "faq-5",
    question: "Can I access DIGITAL BOOK purchased e-books?",
    answer:
      "Yes, all purchased and free e-books are available as DIGITAL BOOK in standard PDF format for offline reading whenever needed.",
  },
  {
    id: "faq-6",
    question: "Can I read an e-book before purchasing?",
    answer:
      "Yes, click the 'Read Preview' button on any e-book card to view sample chapters before making your purchase decision.",
  },
  {
    id: "faq-7",
    question: "How long do I have access to my e-books?",
    answer:
      "Once purchased or unlocked, you get lifetime digital access to your e-books and any future content updates.",
  },
];
