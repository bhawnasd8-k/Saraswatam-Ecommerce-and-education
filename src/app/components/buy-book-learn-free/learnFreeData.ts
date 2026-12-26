export interface BookItem {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  price: number;
  discount: string;
  coverColor: string; // theme identifier for book cover rendering
  coverIcon: "exam" | "gk" | "math" | "reasoning" | "english" | "pyq";
  buyUrl: string;
  learnUrl: string;
}

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: "book" | "play" | "teacher" | "chart";
}

export interface StepItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  iconName: "choose" | "order" | "access" | "learn";
}

export const LEARN_FREE_FEATURES: FeatureItem[] = [
  {
    id: "feat-1",
    number: "01",
    title: "Buy Educational Books",
    description: "Get quality books designed for competitive exams and academic preparation.",
    iconName: "book",
  },
  {
    id: "feat-2",
    number: "02",
    title: "Learn Free",
    description: "Get access to valuable learning resources with your book purchase.",
    iconName: "play",
  },
  {
    id: "feat-3",
    number: "03",
    title: "Expert Guidance",
    description: "Learn from experienced teachers and subject experts.",
    iconName: "teacher",
  },
  {
    id: "feat-4",
    number: "04",
    title: "Better Preparation",
    description: "Study smarter with books, notes, practice questions and learning resources.",
    iconName: "chart",
  },
];

export const LEARN_FREE_BOOKS: BookItem[] = [
  {
    id: "book-1",
    title: "Competitive Exam Master Book",
    description: "Complete guide for all major competitive exams with theory, practice and tips.",
    originalPrice: 699,
    price: 559,
    discount: "20% OFF",
    coverColor: "navy",
    coverIcon: "exam",
    buyUrl: "/checkout?book=1",
    learnUrl: "/learning/master-book/",
  },
  {
    id: "book-2",
    title: "General Knowledge & Current Affairs",
    description: "Stay updated with the latest current affairs and general knowledge topics.",
    originalPrice: 499,
    price: 424,
    discount: "15% OFF",
    coverColor: "teal",
    coverIcon: "gk",
    buyUrl: "/checkout?book=2",
    learnUrl: "/learning/master-book/",
  },
  {
    id: "book-3",
    title: "Mathematics Practice Book",
    description: "Build your concepts with chapter-wise practice questions and detailed solutions.",
    originalPrice: 599,
    price: 449,
    discount: "25% OFF",
    coverColor: "blue",
    coverIcon: "math",
    buyUrl: "/checkout?book=3",
    learnUrl: "/learning/master-book/",
  },
  {
    id: "book-4",
    title: "Reasoning Practice Book",
    description: "Improve your logical thinking with a wide range of practice questions.",
    originalPrice: 499,
    price: 399,
    discount: "20% OFF",
    coverColor: "purple",
    coverIcon: "reasoning",
    buyUrl: "/checkout?book=4",
    learnUrl: "/learning/master-book/",
  },
  {
    id: "book-5",
    title: "English Preparation Book",
    description: "Enhance your grammar, vocabulary and comprehension skills.",
    originalPrice: 399,
    price: 339,
    discount: "15% OFF",
    coverColor: "maroon",
    coverIcon: "english",
    buyUrl: "/checkout?book=5",
    learnUrl: "/learning/master-book/",
  },
  {
    id: "book-6",
    title: "Previous Year Questions",
    description: "Get familiar with exam patterns and important questions from past years.",
    originalPrice: 599,
    price: 479,
    discount: "20% OFF",
    coverColor: "indigo",
    coverIcon: "pyq",
    buyUrl: "/checkout?book=6",
    learnUrl: "/learning/master-book/",
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    id: "step-1",
    stepNumber: "01",
    title: "Choose Your Book",
    description: "Browse and select your favourite book.",
    iconName: "choose",
  },
  {
    id: "step-2",
    stepNumber: "02",
    title: "Place Your Order",
    description: "Complete your purchase securely.",
    iconName: "order",
  },
  {
    id: "step-3",
    stepNumber: "03",
    title: "Get Your Learning Access",
    description: "Unlock free learning resources with your book.",
    iconName: "access",
  },
  {
    id: "step-4",
    stepNumber: "04",
    title: "Start Learning Free",
    description: "Watch videos, read notes and practice anytime.",
    iconName: "learn",
  },
];
