export interface PDFItemData {
  id: string;
  category: string;
  title: string;
  fileUrl: string;
  fileSize: string;
  fileType: string;
}

export interface PDFCategoryData {
  id: string;
  name: string;
  iconName: string; // Lucide / FA icon descriptor
  pdfCount: number;
  pdfs: PDFItemData[];
}

export const INITIAL_DOWNLOADS_DATA: PDFCategoryData[] = [
  {
    id: "geeta",
    name: "Geeta",
    iconName: "BookOpen",
    pdfCount: 3,
    pdfs: [
      {
        id: "geeta-1",
        category: "Geeta",
        title: "Bhagavad Gita Hindi",
        fileUrl: "/pdf/book.pdf",
        fileSize: "5.2 MB",
        fileType: "PDF"
      },
      {
        id: "geeta-2",
        category: "Geeta",
        title: "Bhagavad Gita English",
        fileUrl: "/pdf/book.pdf",
        fileSize: "4.8 MB",
        fileType: "PDF"
      },
      {
        id: "geeta-3",
        category: "Geeta",
        title: "Gita Saar",
        fileUrl: "/pdf/book.pdf",
        fileSize: "3.1 MB",
        fileType: "PDF"
      }
    ]
  },
  {
    id: "ved",
    name: "Ved",
    iconName: "Book",
    pdfCount: 4,
    pdfs: [
      {
        id: "ved-1",
        category: "Ved",
        title: "Rigveda Samhita Hindi Translation",
        fileUrl: "/pdf/book.pdf",
        fileSize: "12.4 MB",
        fileType: "PDF"
      },
      {
        id: "ved-2",
        category: "Ved",
        title: "Yajurveda Samhita Commentary",
        fileUrl: "/pdf/book.pdf",
        fileSize: "10.1 MB",
        fileType: "PDF"
      },
      {
        id: "ved-3",
        category: "Ved",
        title: "Samaveda Text & Chanting Guide",
        fileUrl: "/pdf/book.pdf",
        fileSize: "8.5 MB",
        fileType: "PDF"
      },
      {
        id: "ved-4",
        category: "Ved",
        title: "Atharvaveda Insights & Mantras",
        fileUrl: "/pdf/book.pdf",
        fileSize: "9.2 MB",
        fileType: "PDF"
      }
    ]
  },
  {
    id: "ramayan",
    name: "Ramayan",
    iconName: "Sparkles",
    pdfCount: 5,
    pdfs: [
      {
        id: "ramayan-1",
        category: "Ramayan",
        title: "Shri Ramcharitmanas Sampurna",
        fileUrl: "/pdf/book.pdf",
        fileSize: "15.6 MB",
        fileType: "PDF"
      },
      {
        id: "ramayan-2",
        category: "Ramayan",
        title: "Valmiki Ramayana Sanskrit & Hindi",
        fileUrl: "/pdf/book.pdf",
        fileSize: "18.2 MB",
        fileType: "PDF"
      },
      {
        id: "ramayan-3",
        category: "Ramayan",
        title: "Sunderkand Path & Meaning",
        fileUrl: "/pdf/book.pdf",
        fileSize: "3.4 MB",
        fileType: "PDF"
      },
      {
        id: "ramayan-4",
        category: "Ramayan",
        title: "Hanuman Chalisa & Bajrang Baan",
        fileUrl: "/pdf/book.pdf",
        fileSize: "1.8 MB",
        fileType: "PDF"
      },
      {
        id: "ramayan-5",
        category: "Ramayan",
        title: "Ramayana Balkand Reader Edition",
        fileUrl: "/pdf/book.pdf",
        fileSize: "4.5 MB",
        fileType: "PDF"
      }
    ]
  },
  {
    id: "upanishads",
    name: "Upanishads",
    iconName: "Scroll",
    pdfCount: 6,
    pdfs: [
      {
        id: "upa-1",
        category: "Upanishads",
        title: "Isha Upanishad Commentary",
        fileUrl: "/pdf/book.pdf",
        fileSize: "2.4 MB",
        fileType: "PDF"
      },
      {
        id: "upa-2",
        category: "Upanishads",
        title: "Kena & Katha Upanishad Wisdom",
        fileUrl: "/pdf/book.pdf",
        fileSize: "4.1 MB",
        fileType: "PDF"
      },
      {
        id: "upa-3",
        category: "Upanishads",
        title: "Prashna Upanishad Notes",
        fileUrl: "/pdf/book.pdf",
        fileSize: "3.0 MB",
        fileType: "PDF"
      },
      {
        id: "upa-4",
        category: "Upanishads",
        title: "Mundaka Upanishad Guide",
        fileUrl: "/pdf/book.pdf",
        fileSize: "2.8 MB",
        fileType: "PDF"
      },
      {
        id: "upa-5",
        category: "Upanishads",
        title: "Mandukya Upanishad Karika",
        fileUrl: "/pdf/book.pdf",
        fileSize: "1.9 MB",
        fileType: "PDF"
      },
      {
        id: "upa-6",
        category: "Upanishads",
        title: "Chandogya Upanishad Essentials",
        fileUrl: "/pdf/book.pdf",
        fileSize: "7.8 MB",
        fileType: "PDF"
      }
    ]
  },
  {
    id: "spiritual",
    name: "Spiritual Books",
    iconName: "HeartHandshake",
    pdfCount: 8,
    pdfs: [
      {
        id: "sp-1",
        category: "Spiritual Books",
        title: "Yoga Sutras of Patanjali",
        fileUrl: "/pdf/book.pdf",
        fileSize: "4.5 MB",
        fileType: "PDF"
      },
      {
        id: "sp-2",
        category: "Spiritual Books",
        title: "Spiritual Gems for Daily Peace",
        fileUrl: "/pdf/book.pdf",
        fileSize: "5.1 MB",
        fileType: "PDF"
      },
      {
        id: "sp-3",
        category: "Spiritual Books",
        title: "Meditation & Mind Control Manual",
        fileUrl: "/pdf/book.pdf",
        fileSize: "3.8 MB",
        fileType: "PDF"
      },
      {
        id: "sp-4",
        category: "Spiritual Books",
        title: "Self-Realization Path & Philosophy",
        fileUrl: "/pdf/book.pdf",
        fileSize: "6.2 MB",
        fileType: "PDF"
      },
      {
        id: "sp-5",
        category: "Spiritual Books",
        title: "Mind & Soul Wisdom Stories",
        fileUrl: "/pdf/book.pdf",
        fileSize: "4.0 MB",
        fileType: "PDF"
      },
      {
        id: "sp-6",
        category: "Spiritual Books",
        title: "Chaitanya Charitamrita Overview",
        fileUrl: "/pdf/book.pdf",
        fileSize: "8.9 MB",
        fileType: "PDF"
      },
      {
        id: "sp-7",
        category: "Spiritual Books",
        title: "Bhakti Rasamrita Sindhu Guide",
        fileUrl: "/pdf/book.pdf",
        fileSize: "5.6 MB",
        fileType: "PDF"
      },
      {
        id: "sp-8",
        category: "Spiritual Books",
        title: "Light of Truth (Satyarth Prakash)",
        fileUrl: "/pdf/book.pdf",
        fileSize: "7.1 MB",
        fileType: "PDF"
      }
    ]
  },
  {
    id: "vedic",
    name: "Vedic Books",
    iconName: "Sun",
    pdfCount: 7,
    pdfs: [
      {
        id: "vb-1",
        category: "Vedic Books",
        title: "Vedic Astrology Essentials",
        fileUrl: "/pdf/book.pdf",
        fileSize: "6.4 MB",
        fileType: "PDF"
      },
      {
        id: "vb-2",
        category: "Vedic Books",
        title: "Vastu Shastra Principles & Architecture",
        fileUrl: "/pdf/book.pdf",
        fileSize: "8.1 MB",
        fileType: "PDF"
      },
      {
        id: "vb-3",
        category: "Vedic Books",
        title: "Vedic Mathematics Secrets & Tricks",
        fileUrl: "/pdf/book.pdf",
        fileSize: "5.5 MB",
        fileType: "PDF"
      },
      {
        id: "vb-4",
        category: "Vedic Books",
        title: "Ayurveda Core Principles Handbook",
        fileUrl: "/pdf/book.pdf",
        fileSize: "9.0 MB",
        fileType: "PDF"
      },
      {
        id: "vb-5",
        category: "Vedic Books",
        title: "Vedic Rituals & Sacred Mantras",
        fileUrl: "/pdf/book.pdf",
        fileSize: "7.3 MB",
        fileType: "PDF"
      },
      {
        id: "vb-6",
        category: "Vedic Books",
        title: "Sanskrit Grammar & Pronunciation",
        fileUrl: "/pdf/book.pdf",
        fileSize: "6.8 MB",
        fileType: "PDF"
      },
      {
        id: "vb-7",
        category: "Vedic Books",
        title: "Vedic Chanting Rules & Metres",
        fileUrl: "/pdf/book.pdf",
        fileSize: "4.2 MB",
        fileType: "PDF"
      }
    ]
  }
];

export interface QuickCategory {
  id: string;
  name: string;
  desc: string;
  icon: string;
}

export const QUICK_CATEGORIES: QuickCategory[] = [
  {
    id: "spiritual",
    name: "Spiritual Books",
    desc: "Vedic, Upanishads & Spiritual Philosophy",
    icon: "fa-solid fa-om",
  },
  {
    id: "devotional",
    name: "Devotional Books",
    desc: "Stotram, Bhajans & Stuti Collections",
    icon: "fa-solid fa-hands-praying",
  },
  {
    id: "educational",
    name: "Educational Books",
    desc: "Sanskrit Grammar, Literature & Textbooks",
    icon: "fa-solid fa-graduation-cap",
  },
  {
    id: "exam",
    name: "Exam Preparation",
    desc: "CTET, NET, TGT/PGT & Competitive MCQs",
    icon: "fa-solid fa-trophy",
  },
];

export interface FeaturedDownloadItem {
  id: string;
  title: string;
  desc: string;
  author?: string;
  category: string;
  image: string;
  actionType: "purchase" | "read";
  fileUrl: string;
  badge?: string;
  originalPrice?: number;
  price?: number;
  discount?: string;
  rating?: number;
  reviewsCount?: number;
  validity?: string;
}

export const FEATURED_DOWNLOADS: FeaturedDownloadItem[] = [
  {
    id: "feat-1",
    title: "Competitive Exam Master Book",
    desc: "Complete preparation for all major competitive exams with updated syllabus, practice sets and expert guidance.",
    author: "Saraswatam Experts",
    category: "Exam Preparation",
    image: "/img/buy-book-learn-free-hero.jpg",
    actionType: "purchase",
    badge: "POPULAR",
    originalPrice: 299,
    price: 199,
    discount: "33% OFF",
    rating: 4.8,
    reviewsCount: 120,
    fileUrl: "/pdf/book.pdf",
    validity: "Valid for 1 year after purchase",
  },
  {
    id: "feat-2",
    title: "Sanskrit Vyakaran Praveshika",
    desc: "Comprehensive Sanskrit grammar guide covering Sandhi, Samasa, and verb forms with easy practice exercises.",
    author: "Dr. Ramanand Shastri",
    category: "Educational Books",
    image: "/img/book/mahakata.png",
    actionType: "purchase",
    badge: "POPULAR",
    originalPrice: 349,
    price: 249,
    discount: "28% OFF",
    rating: 4.8,
    reviewsCount: 95,
    fileUrl: "/pdf/book.pdf",
    validity: "Valid for 1 year after purchase",
  },
  {
    id: "feat-3",
    title: "Shri Ramcharitmanas Sampurna",
    desc: "Complete Awadhi sacred scripture featuring all 7 Kandas with word-by-word Hindi translation and commentary.",
    author: "Goswami Tulsidas",
    category: "Devotional Books",
    image: "/img/book/ram.png",
    actionType: "read",
    badge: "FEATURED",
    originalPrice: 399,
    price: 0,
    discount: "FREE",
    rating: 4.9,
    reviewsCount: 180,
    fileUrl: "/pdf/book.pdf",
    validity: "Valid for 1 year after purchase",
  },
  {
    id: "feat-4",
    title: "Rigveda Samhita Translation",
    desc: "Authentic Vedic suktas and mantras with detailed Sanskrit etymology and Hindi prose explanation.",
    author: "Vedic Research Council",
    category: "Spiritual Books",
    image: "/img/buy-book-learn-free-hero.jpg",
    actionType: "purchase",
    badge: "VEDIC",
    originalPrice: 499,
    price: 349,
    discount: "30% OFF",
    rating: 4.7,
    reviewsCount: 84,
    fileUrl: "/pdf/book.pdf",
    validity: "Valid for 1 year after purchase",
  },
  {
    id: "feat-5",
    title: "CTET Sanskrit Solved Papers",
    desc: "Chapter-wise previous year question bank with detailed pedagogical solutions and exam strategy guides.",
    author: "Saraswatam Faculty",
    category: "Exam Preparation",
    image: "/img/book/08.png",
    actionType: "purchase",
    badge: "EXAM PREP",
    originalPrice: 299,
    price: 199,
    discount: "33% OFF",
    rating: 4.8,
    reviewsCount: 110,
    fileUrl: "/pdf/book.pdf",
    validity: "Valid for 1 year after purchase",
  },
  {
    id: "feat-6",
    title: "Yoga Sutras of Patanjali",
    desc: "Classical exposition of Raja Yoga with original Sanskrit aphorisms and modern practical commentary.",
    author: "Maharishi Patanjali",
    category: "Spiritual Books",
    image: "/img/ebooks-hero-visual.jpg",
    actionType: "read",
    badge: "POPULAR",
    originalPrice: 249,
    price: 0,
    discount: "FREE",
    rating: 4.9,
    reviewsCount: 145,
    fileUrl: "/pdf/book.pdf",
    validity: "Valid for 1 year after purchase",
  },
];
