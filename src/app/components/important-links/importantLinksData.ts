export interface ImportantLinkItem {
  id: string;
  name: string;
  subtitle?: string;
  url: string;
  iconName: "ugc" | "cbse" | "ncert" | "moe" | "nta" | "default";
  logoUrl?: string;
}

export const IMPORTANT_LINKS_DATA: ImportantLinkItem[] = [
  {
    id: "ugc",
    name: "University Grant Commission",
    subtitle: "Higher Education Regulatory Authority",
    url: "https://www.ugc.gov.in/",
    iconName: "ugc",
    logoUrl: "/img/important-links/ugc-logo.png",
  },
  {
    id: "cbse",
    name: "Central Board of School Examination",
    subtitle: "National Secondary & Higher Secondary Board",
    url: "https://www.cbse.gov.in/",
    iconName: "cbse",
    logoUrl: "/img/important-links/cbse-logo.png",
  },
  {
    id: "ncert",
    name: "National Council of Educational Research & Training",
    subtitle: "School Curriculum & Educational Materials",
    url: "https://ncert.nic.in/",
    iconName: "ncert",
    logoUrl: "/img/important-links/ncert-logo.png",
  },
  {
    id: "moe",
    name: "Ministry of Education (Govt. of India)",
    subtitle: "Apex Policy & Educational Administration",
    url: "https://www.education.gov.in/",
    iconName: "moe",
    logoUrl: "/img/important-links/moe-logo.png",
  },
  {
    id: "nta",
    name: "National Testing Agency (NTA)",
    subtitle: "National Competitive & Entrance Examinations",
    url: "https://nta.ac.in/",
    iconName: "nta",
    logoUrl: "/img/important-links/nta-logo.png",
  },
];
