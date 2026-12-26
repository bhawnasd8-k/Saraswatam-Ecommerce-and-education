export interface LessonItem {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
  previewAvailable: boolean;
  videoUrl?: string;
  description?: string;
}

export interface CourseSection {
  id: string;
  title: string;
  iconName: "calculator" | "brain" | "book" | "globe";
  lessonsCount: number;
  lessons: LessonItem[];
}

export interface CourseDetail {
  id: string;
  title: string;
  category: string;
  discountBadge: string;
  thumbnail: string;
  rating: number;
  studentsCount: string;
  duration: string;
  updatedDate: string;
  description: string;
  totalLessons: number;
  sections: CourseSection[];
}

export const COURSE_DETAIL_DATA: CourseDetail = {
  id: "competitive-exam-master-book",
  title: "Competitive Exam Master Book",
  category: "Technology & Career",
  discountBadge: "20% OFF",
  thumbnail: "/img/buy-book-learn-free-hero.jpg",
  rating: 4.4,
  studentsCount: "1,533",
  duration: "24 hours",
  updatedDate: "9/2026",
  description:
    "Learn how to become a competitive exam expert with real-world skills, practical examples and industry best practices. Master Quantitative Aptitude, Reasoning Ability, English Language and General Awareness with structured chapters.",
  totalLessons: 20,
  sections: [
    {
      id: "sec-quant",
      title: "Quantitative Aptitude",
      iconName: "calculator",
      lessonsCount: 5,
      lessons: [
        {
          id: "quant-1",
          title: "Number System – Basics to Advanced",
          duration: "7:36",
          thumbnail: "/img/top-book/01.png",
          previewAvailable: true,
          description: "Foundational concepts of real numbers, divisibility rules, remainders, and prime factorization shortcuts."
        },
        {
          id: "quant-2",
          title: "Simplification Tricks and Shortcuts",
          duration: "9:14",
          thumbnail: "/img/categoryimg/01.png",
          previewAvailable: true,
          description: "BODMAS rules, approximation methods, surds and indices speed calculation techniques."
        },
        {
          id: "quant-3",
          title: "Percentage & Profit Loss",
          duration: "8:45",
          thumbnail: "/img/libs-img/g1.png",
          previewAvailable: true,
          description: "Fraction-to-percentage conversions, marked price, discount formulas, and successive percentage change."
        },
        {
          id: "quant-4",
          title: "Ratio and Proportion",
          duration: "6:52",
          thumbnail: "/img/news/post-1.jpg",
          previewAvailable: true,
          description: "Direct and inverse proportions, mixture and alligation basics, and partnership calculations."
        },
        {
          id: "quant-5",
          title: "Time & Work",
          duration: "10:20",
          thumbnail: "/img/book/01.png",
          previewAvailable: true,
          description: "Unitary methods, efficiency ratios, pipes and cisterns problem-solving models."
        },
      ],
    },
    {
      id: "sec-reasoning",
      title: "Reasoning Ability",
      iconName: "brain",
      lessonsCount: 5,
      lessons: [
        {
          id: "reas-1",
          title: "Logical Reasoning Basics",
          duration: "8:12",
          thumbnail: "/img/top-book/02.png",
          previewAvailable: true,
          description: "Core principles of deductive and inductive logic, statement-assumption relations, and argument strength."
        },
        {
          id: "reas-2",
          title: "Coding-Decoding",
          duration: "7:40",
          thumbnail: "/img/categoryimg/02.png",
          previewAvailable: true,
          description: "Letter shifting patterns, numerical coding, substitution ciphers, and conditional matrix coding."
        },
        {
          id: "reas-3",
          title: "Blood Relations",
          duration: "9:05",
          thumbnail: "/img/libs-img/g2.png",
          previewAvailable: true,
          description: "Family tree drawing techniques, coded relationship decoding, and single-statement analysis."
        },
        {
          id: "reas-4",
          title: "Series & Patterns",
          duration: "6:30",
          thumbnail: "/img/news/post-2.jpg",
          previewAvailable: true,
          description: "Arithmetic, geometric, alternating series, and alphanumeric pattern identification."
        },
        {
          id: "reas-5",
          title: "Seating Arrangement",
          duration: "11:15",
          thumbnail: "/img/book/02.png",
          previewAvailable: true,
          description: "Linear row layouts, circular facing in/out diagrams, and rectangular table arrangement puzzles."
        },
      ],
    },
    {
      id: "sec-english",
      title: "English Language",
      iconName: "book",
      lessonsCount: 5,
      lessons: [
        {
          id: "eng-1",
          title: "Grammar Fundamentals",
          duration: "8:50",
          thumbnail: "/img/top-book/03.png",
          previewAvailable: true,
          description: "Subject-verb agreement, tenses, prepositions, and active-passive voice transformation."
        },
        {
          id: "eng-2",
          title: "Vocabulary Building",
          duration: "7:25",
          thumbnail: "/img/categoryimg/03.png",
          previewAvailable: true,
          description: "High-frequency root words, prefixes/suffixes, synonyms, antonyms, and contextual idioms."
        },
        {
          id: "eng-3",
          title: "Reading Comprehension",
          duration: "12:10",
          thumbnail: "/img/libs-img/g3.png",
          previewAvailable: true,
          description: "Skimming, scanning, passage tone identification, and inference-based question solving."
        },
        {
          id: "eng-4",
          title: "Error Detection",
          duration: "6:40",
          thumbnail: "/img/news/post-3.jpg",
          previewAvailable: true,
          description: "Spotting common grammatical errors in sentences and identifying incorrect usage."
        },
        {
          id: "eng-5",
          title: "Sentence Improvement",
          duration: "8:15",
          thumbnail: "/img/book/03.png",
          previewAvailable: true,
          description: "Clause rephrasing, parallel structure enforcement, and modifier positioning."
        },
      ],
    },
    {
      id: "sec-ga",
      title: "General Awareness",
      iconName: "globe",
      lessonsCount: 5,
      lessons: [
        {
          id: "ga-1",
          title: "Indian History",
          duration: "10:45",
          thumbnail: "/img/top-book/04.png",
          previewAvailable: true,
          description: "Ancient Vedic periods, medieval kingdoms, modern freedom struggle, and key milestones."
        },
        {
          id: "ga-2",
          title: "Indian Geography",
          duration: "9:30",
          thumbnail: "/img/categoryimg/04.png",
          previewAvailable: true,
          description: "Physiographic divisions, river drainage basins, climate zones, and national parks."
        },
        {
          id: "ga-3",
          title: "Indian Polity",
          duration: "11:20",
          thumbnail: "/img/libs-img/g4.png",
          previewAvailable: true,
          description: "Constitutional framework, fundamental rights, parliament functioning, and judiciary structure."
        },
        {
          id: "ga-4",
          title: "Current Affairs",
          duration: "8:15",
          thumbnail: "/img/news/post-4.jpg",
          previewAvailable: true,
          description: "National summits, global agreements, government schemes, and sports/awards highlights."
        },
        {
          id: "ga-5",
          title: "General Science",
          duration: "9:55",
          thumbnail: "/img/book/07.png",
          previewAvailable: true,
          description: "Physics laws, everyday chemistry, human physiology, and environmental science fundamentals."
        },
      ],
    },
  ],
};

export function getCourseDataBySlug(slug?: string): CourseDetail {
  if (!slug) return COURSE_DETAIL_DATA;
  const s = slug.toLowerCase();
  if (s.includes("gk") || s.includes("current-affairs")) {
    return {
      ...COURSE_DETAIL_DATA,
      id: "gk-current-affairs",
      title: "General Knowledge & Current Affairs Masterclass",
      category: "General Awareness & Current Affairs",
      discountBadge: "15% OFF",
      description:
        "Master national & international affairs, static GK, history, polity, geography, and general science with chapter-wise video sessions and revision tests.",
    };
  }
  if (s.includes("math") || s.includes("quant")) {
    return {
      ...COURSE_DETAIL_DATA,
      id: "mathematics",
      title: "Mathematics & Quantitative Aptitude Course",
      category: "Mathematics & Aptitude",
      discountBadge: "25% OFF",
      description:
        "Build complete arithmetic, algebra, geometry, and number system speed calculation techniques tailored for competitive examinations.",
    };
  }
  if (s.includes("reasoning")) {
    return {
      ...COURSE_DETAIL_DATA,
      id: "reasoning",
      title: "Logical Reasoning & Analytical Ability Course",
      category: "Reasoning & Mental Ability",
      discountBadge: "20% OFF",
      description:
        "Conquer puzzles, coding-decoding, syllogisms, blood relations, and seating arrangements with stepwise shortcuts.",
    };
  }
  if (s.includes("english")) {
    return {
      ...COURSE_DETAIL_DATA,
      id: "english",
      title: "English Language & Comprehension Course",
      category: "Language & Communication",
      discountBadge: "15% OFF",
      description:
        "Master essential grammar rules, vocabulary roots, reading comprehension strategies, and sentence error corrections.",
    };
  }
  if (s.includes("paper") || s.includes("pyq")) {
    return {
      ...COURSE_DETAIL_DATA,
      id: "previous-year-papers",
      title: "Previous Year Questions & Mock Paper Walkthroughs",
      category: "Exam Simulation & PYQ",
      discountBadge: "20% OFF",
      description:
        "Solve past 10 years actual competitive exam papers with in-depth video explanations and time-saving techniques.",
    };
  }
  return COURSE_DETAIL_DATA;
}

