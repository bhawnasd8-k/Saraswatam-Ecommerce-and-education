export interface TeacherItem {
  id: string;
  name: string;
  subject: string;
  category: string;
  experience: string;
  yearsOfExp: number;
  rating: number;
  reviewsCount: number;
  location: string;
  mode: "Online & Offline" | "Online" | "Offline";
  price: number;
  verified: boolean;
  avatarUrl: string;
  bio: string;
  badgeColor?: string;
  classLevel?: string;
  board?: string;
  studyMode?: string;
  service?: "FREE" | "PAID";
  pincode?: string;
}

export interface StatItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: "verified" | "experience" | "mode" | "students";
}

export interface SubjectCategory {
  id: string;
  name: string;
  count: string;
  iconName: "math" | "science" | "physics" | "chemistry" | "biology" | "english" | "reasoning" | "gk";
}

export interface TeacherStepItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  iconName: "search" | "compare" | "demo" | "learn";
}

export interface StudentTestimonial {
  id: string;
  name: string;
  roleLocation: string;
  avatarUrl: string;
  rating: number;
  comment: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TEACHERS_STATS: StatItem[] = [
  {
    id: "stat-1",
    title: "Verified Teachers",
    subtitle: "Learn from trusted and verified educators",
    iconName: "verified",
  },
  {
    id: "stat-2",
    title: "10+ Years Experience",
    subtitle: "Experienced teachers across multiple subjects",
    iconName: "experience",
  },
  {
    id: "stat-3",
    title: "Online & Offline",
    subtitle: "Choose the learning mode that suits you",
    iconName: "mode",
  },
  {
    id: "stat-4",
    title: "50K+ Students",
    subtitle: "Trusted by students across India",
    iconName: "students",
  },
];

export const TEACHERS_DATA: TeacherItem[] = [
  {
    id: "teacher-1",
    name: "Anita Sharma",
    subject: "Mathematics",
    category: "Mathematics",
    experience: "12 Years Experience",
    yearsOfExp: 12,
    rating: 4.9,
    reviewsCount: 128,
    location: "Agra",
    mode: "Online & Offline",
    price: 500,
    verified: true,
    avatarUrl: "/img/team/01.jpg",
    bio: "M.Sc. Mathematics specialist with 12+ years preparing students for Board & Entrance exams.",
    classLevel: "HIGHER",
    board: "CBSE",
    studyMode: "HOME TUITION",
    service: "PAID",
    pincode: "282001",
  },
  {
    id: "teacher-2",
    name: "Rahul Verma",
    subject: "Physics",
    category: "Physics",
    experience: "8 Years Experience",
    yearsOfExp: 8,
    rating: 4.8,
    reviewsCount: 96,
    location: "Agra",
    mode: "Online",
    price: 450,
    verified: true,
    avatarUrl: "/img/team/02.jpg",
    bio: "Ex-IITian and Physics mentor specializing in conceptual clarity and numerical problem solving.",
    classLevel: "SECONDARY",
    board: "COMPETITION",
    studyMode: "COACHING",
    service: "PAID",
    pincode: "282002",
  },
  {
    id: "teacher-3",
    name: "Priya Singh",
    subject: "English",
    category: "English",
    experience: "10 Years Experience",
    yearsOfExp: 10,
    rating: 4.9,
    reviewsCount: 114,
    location: "Mathura",
    mode: "Online & Offline",
    price: 400,
    verified: true,
    avatarUrl: "/img/team/03.jpg",
    bio: "Expert in English Literature, Grammar, Vocabulary, and Competitive Spoken English.",
    classLevel: "LANGUAGE",
    board: "ICSE",
    studyMode: "ONLINE",
    service: "PAID",
    pincode: "281001",
  },
  {
    id: "teacher-4",
    name: "Acharya Devrat",
    subject: "Sanskrit",
    category: "Sanskrit",
    experience: "14 Years Experience",
    yearsOfExp: 14,
    rating: 5.0,
    reviewsCount: 142,
    location: "Mathura",
    mode: "Online & Offline",
    price: 350,
    verified: true,
    avatarUrl: "/img/team/04.jpg",
    bio: "Vedanta & Vyakaran scholar teaching Classical Sanskrit, Vedic Literature & Grammar.",
    classLevel: "SPIRITUAL",
    board: "STATE BOARD",
    studyMode: "GURUKUL",
    service: "FREE",
    pincode: "281003",
  },
  {
    id: "teacher-5",
    name: "Dr. Vikram Roy",
    subject: "Chemistry",
    category: "Chemistry",
    experience: "15 Years Experience",
    yearsOfExp: 15,
    rating: 5.0,
    reviewsCount: 165,
    location: "Delhi",
    mode: "Online & Offline",
    price: 600,
    verified: true,
    avatarUrl: "/img/team/05.jpg",
    bio: "Ph.D. Organic Chemistry educator with proven track record of top JEE/NEET rankers.",
    classLevel: "HIGHER",
    board: "CBSE",
    studyMode: "PRIVATE INSTITUTE",
    service: "PAID",
    pincode: "110001",
  },
  {
    id: "teacher-6",
    name: "Sunita Gupta",
    subject: "Biology",
    category: "Biology",
    experience: "9 Years Experience",
    yearsOfExp: 9,
    rating: 4.9,
    reviewsCount: 104,
    location: "Lucknow",
    mode: "Online & Offline",
    price: 480,
    verified: true,
    avatarUrl: "/img/team/06.jpg",
    bio: "Passionate NEET Biology faculty focused on NCERT deep-dive and diagrammatic mastery.",
    classLevel: "SECONDARY",
    board: "CBSE",
    studyMode: "COACHING",
    service: "PAID",
    pincode: "226001",
  },
  {
    id: "teacher-7",
    name: "Rajesh Saxena",
    subject: "History",
    category: "History",
    experience: "11 Years Experience",
    yearsOfExp: 11,
    rating: 4.8,
    reviewsCount: 91,
    location: "Jaipur",
    mode: "Online",
    price: 380,
    verified: true,
    avatarUrl: "/img/team/02.jpg",
    bio: "Civil Services faculty simplifying Indian History, World History, Polity, and Culture.",
    classLevel: "COMPETITIVE",
    board: "COMPETITION",
    studyMode: "GOVT. INSTITUTE",
    service: "FREE",
    pincode: "302001",
  },
  {
    id: "teacher-8",
    name: "Neha Mishra",
    subject: "Computer",
    category: "Computer",
    experience: "6 Years Experience",
    yearsOfExp: 6,
    rating: 4.7,
    reviewsCount: 75,
    location: "Agra",
    mode: "Online & Offline",
    price: 320,
    verified: true,
    avatarUrl: "/img/team/03.jpg",
    bio: "Computer Science teacher specializing in Python, Java, Web Development & Class 10/12 IT.",
    classLevel: "JUNIOR",
    board: "ICSE",
    studyMode: "HOME TUITION",
    service: "PAID",
    pincode: "282005",
  },
  {
    id: "teacher-9",
    name: "Dr. Suresh Shastri",
    subject: "Hindi",
    category: "Hindi",
    experience: "16 Years Experience",
    yearsOfExp: 16,
    rating: 4.9,
    reviewsCount: 150,
    location: "Varanasi",
    mode: "Offline",
    price: 350,
    verified: true,
    avatarUrl: "/img/team/04.jpg",
    bio: "Hindi Literature & Grammar expert with 16+ years of university and board teaching.",
    classLevel: "COLLEGE",
    board: "UNIVERSITY",
    studyMode: "OTHER",
    service: "FREE",
    pincode: "221001",
  },
  {
    id: "teacher-10",
    name: "Alok Srivastava",
    subject: "Economics",
    category: "Economics",
    experience: "9 Years Experience",
    yearsOfExp: 9,
    rating: 4.8,
    reviewsCount: 88,
    location: "Prayagraj",
    mode: "Online",
    price: 420,
    verified: true,
    avatarUrl: "/img/team/05.jpg",
    bio: "Micro & Macro Economics mentor for CBSE Class 11-12 and Commerce Undergraduates.",
    classLevel: "COLLEGE",
    board: "CBSE",
    studyMode: "PRIVATE INSTITUTE",
    service: "PAID",
    pincode: "211001",
  },
  {
    id: "teacher-11",
    name: "Meenakshi Joshi",
    subject: "Geography",
    category: "Geography",
    experience: "8 Years Experience",
    yearsOfExp: 8,
    rating: 4.7,
    reviewsCount: 64,
    location: "Kanpur",
    mode: "Online & Offline",
    price: 360,
    verified: true,
    avatarUrl: "/img/team/06.jpg",
    bio: "Physical & Human Geography expert focusing on map work, environmental science & GIS.",
    classLevel: "SECONDARY",
    board: "STATE BOARD",
    studyMode: "COACHING",
    service: "PAID",
    pincode: "208001",
  },
  {
    id: "teacher-12",
    name: "Vikas Pathak",
    subject: "Civics",
    category: "Civics",
    experience: "10 Years Experience",
    yearsOfExp: 10,
    rating: 4.8,
    reviewsCount: 79,
    location: "Lucknow",
    mode: "Online",
    price: 390,
    verified: true,
    avatarUrl: "/img/team/01.jpg",
    bio: "Polity and Indian Constitution educator for Board exams and Civil Services Foundation.",
    classLevel: "COMPETITIVE",
    board: "OTHER BOARD",
    studyMode: "ONLINE",
    service: "PAID",
    pincode: "226002",
  }
];

export const SUBJECT_CATEGORIES: SubjectCategory[] = [
  { id: "math", name: "Mathematics", count: "45+ Teachers", iconName: "math" },
  { id: "sci", name: "Science", count: "38+ Teachers", iconName: "science" },
  { id: "phy", name: "Physics", count: "32+ Teachers", iconName: "physics" },
  { id: "chem", name: "Chemistry", count: "29+ Teachers", iconName: "chemistry" },
  { id: "bio", name: "Biology", count: "26+ Teachers", iconName: "biology" },
  { id: "eng", name: "English", count: "40+ Teachers", iconName: "english" },
  { id: "reason", name: "Reasoning", count: "24+ Teachers", iconName: "reasoning" },
  { id: "gk", name: "General Knowledge", count: "30+ Teachers", iconName: "gk" },
];

export const TEACHER_HOW_STEPS: TeacherStepItem[] = [
  {
    id: "step-1",
    stepNumber: "01",
    title: "Search Your Teacher",
    description: "Search teachers by subject, location or course.",
    iconName: "search",
  },
  {
    id: "step-2",
    stepNumber: "02",
    title: "Compare Profiles",
    description: "Check experience, ratings, teaching mode and fees.",
    iconName: "compare",
  },
  {
    id: "step-3",
    stepNumber: "03",
    title: "Book a Demo",
    description: "Connect with the teacher and schedule a demo class.",
    iconName: "demo",
  },
  {
    id: "step-4",
    stepNumber: "04",
    title: "Start Learning",
    description: "Choose your teacher and begin your learning journey.",
    iconName: "learn",
  },
];

export const STUDENT_TESTIMONIALS: StudentTestimonial[] = [
  {
    id: "test-1",
    name: "Sneha Gupta",
    roleLocation: "Student, Agra",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    comment:
      "Finding a good Mathematics teacher became so easy. I was able to compare teachers and book a demo class quickly. Highly recommended!",
  },
  {
    id: "test-2",
    name: "Rohit Verma",
    roleLocation: "Student, Mathura",
    avatarUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    comment:
      "The platform helped me find the right Physics teacher near my location. The experience has been great and my concepts are super clear now.",
  },
  {
    id: "test-3",
    name: "Neha Singh",
    roleLocation: "Student, Agra",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    comment:
      "Very easy to use and reliable. I found an excellent English teacher within a few days. The online demo class option is super helpful!",
  },
];

export const TEACHER_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How can I find a teacher near me?",
    answer:
      "You can search for teachers by subject, location or course using our search and filter options. You can also browse through the list of available teachers in your area.",
  },
  {
    id: "faq-2",
    question: "Can I choose between online and offline classes?",
    answer:
      "Yes! Teachers list their available teaching modes (Online, Offline in-person at center/home, or Both). You can filter teachers specifically by your preferred learning mode.",
  },
  {
    id: "faq-3",
    question: "Can I book a demo class before joining?",
    answer:
      "Absolutely. Simply click the 'Book a Demo' button on any teacher's profile card to schedule an introductory demo session with the educator.",
  },
  {
    id: "faq-4",
    question: "How do I compare teachers?",
    answer:
      "You can easily compare teachers by reviewing their years of experience, student ratings, verified credentials, location, teaching mode, and hourly fees on their cards.",
  },
  {
    id: "faq-5",
    question: "Are the teachers verified?",
    answer:
      "Yes, all educators marked with the green Verified Teacher badge have undergone identity check, educational background verification, and teaching quality checks.",
  },
  {
    id: "faq-6",
    question: "How much does a teacher usually charge?",
    answer:
      "Fees vary based on teacher experience, subject complexity, and class level—typically ranging from ₹300/hr to ₹800/hr. You can filter search results by your budget.",
  },
];
