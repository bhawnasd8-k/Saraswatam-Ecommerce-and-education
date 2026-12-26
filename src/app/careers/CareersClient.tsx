"use client";

import { useState } from "react";
import Link from "next/link";
import Breadcrumb from "@/app/components/common/Breadcrumb";
import {
  Briefcase,
  MapPin,
  Clock,
  Sparkles,
  Search,
  ChevronDown,
  ChevronUp,
  X,
  Upload,
  CheckCircle2,
  Heart,
  TrendingUp,
  Award,
  BookOpen,
  Users,
  ShieldCheck,
  GraduationCap,
  ArrowRight,
  Send,
  Building,
  FileText,
} from "lucide-react";
import styles from "./Careers.module.css";

interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  snippet: string;
  responsibilities: string[];
  requirements: string[];
  postedDate: string;
}

const INITIAL_JOBS: JobOpening[] = [


  {
    id: "job-3",
    title: "Sanskrit & Hindi Content Writer",
    department: "Content",
    location: "Remote",
    type: "Full Time",
    experience: "0-2 Years",
    snippet:
      "Create high-quality study materials, book summaries, competitive exam practice sets, and blogs in Hindi and Sanskrit for students.",
    responsibilities: [
      "Write, edit, and proofread educational literature, competitive exam notes, and blogs.",
      "Collaborate with subject matter experts to curate accurate and authentic learning content.",
      "Structure content for online courseware and physical academic publication.",
      "Ensure adherence to editorial guidelines, grammar, and literary quality.",
    ],
    requirements: [
      "Strong command over written Hindi and Sanskrit grammar and vocabulary.",
      "Background in Hindi/Sanskrit Literature (B.A./M.A. preferred) or Educational Content.",
      "Ability to write engaging, concise, and academically accurate explanations.",
      "Basic computer knowledge and ability to use Hindi typing tools.",
    ],
    postedDate: "1 week ago",
  },

  {
    id: "job-5",
    title: "Academic Counselor & Student Advisor",
    department: "Student Support",
    location: "Agra",
    type: "Full Time",
    experience: "1-3 Years",
    snippet:
      "Guide students and teachers on choosing the right books, MCQ test series, and e-learning packages for competitive exams.",
    responsibilities: [
      "Provide empathetic support to students and teachers via phone, WhatsApp, and email.",
      "Understand student requirements and recommend relevant study materials and test series.",
      "Resolve customer queries regarding order status, delivery, and digital content access.",
      "Maintain student feedback records to help improve Saraswatam products.",
    ],
    requirements: [
      "Excellent verbal and written communication skills in Hindi and English.",
      "Friendly, student-centric personality with active listening capabilities.",
      "Prior experience in educational counseling, sales, or customer support is a plus.",
      "Basic proficiency in computers and CRM / support ticketing tools.",
    ],
    postedDate: "5 days ago",
  },

];

const WHY_US_ITEMS = [
  {
    icon: Heart,
    title: "Mission-Driven Culture",
    desc: "We are on a unified mission to make authentic literature and top-tier exam preparation accessible to every student across India.",
  },
  {
    icon: Sparkles,
    title: "Creative Autonomy",
    desc: "We empower every team member with the ownership and freedom to innovate, experiment, and bring bold ideas into reality.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Growth",
    desc: "Fast-track your career with dedicated learning stipends, hands-on mentorship, and clear paths for internal advancement.",
  },
  {
    icon: Award,
    title: "Competitive Compensation",
    desc: "Enjoy market-leading salaries, performance bonuses, health coverage, and employee discounts on all Saraswatam publications.",
  },
];

const CULTURE_GALLERY = [
  { img: "/img/libs-img/g1.png", title: "Creative Publishing Desk" },
  { img: "/img/libs-img/g2.png", title: "Tech & E-Learning Lab" },
  { img: "/img/libs-img/g3.png", title: "Student Counseling Center" },
  { img: "/img/libs-img/g4.png", title: "Book Launch & Literary Event" },
  { img: "/img/libs-img/g5.png", title: "Collaborative Team Brainstorm" },
  { img: "/img/libs-img/g6.png", title: "Author & Faculty Meetups" },
];

const VALUES_ITEMS = [
  {
    icon: BookOpen,
    title: "Authenticity & Quality",
    desc: "Every word we publish undergoes rigorous review by subject experts to maintain educational integrity.",
  },
  {
    icon: Users,
    title: "Student First",
    desc: "From pricing to software features, every decision is measured by how much value it delivers to learners.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity & Trust",
    desc: "We maintain complete transparency in our editorial processes, hiring, and community interactions.",
  },
  {
    icon: GraduationCap,
    title: "Lifelong Curiosity",
    desc: "We encourage continuous learning, curiosity, and personal growth for both our students and team members.",
  },
];

const FAQS = [
  {
    q: "What is the hiring process like at Saraswatam?",
    a: "Our hiring process typically involves 3 key steps: 1) Initial application screening, 2) Technical or practical assignment related to your role, and 3) Interaction with department leads and founders. We aim to complete the process within 10-14 days.",
  },
  {
    q: "Are remote roles truly remote?",
    a: "Yes! For roles designated as 'Remote', you can work from anywhere in India. We provide digital workspace tools, regular virtual syncs, and clear deliverable-based goals.",
  },
  {
    q: "Can fresh graduates or final-year students apply?",
    a: "Absolutely! We welcome fresh talent, especially for Content Writing, Student Support, and Junior Graphic Design roles. We value passion, problem-solving, and domain knowledge above years of experience.",
  },
  {
    q: "What benefits do Saraswatam employees receive?",
    a: "Our team enjoys competitive salary packages, performance-based bonuses, paid annual leaves, employee book discounts, learning resource allowances, and flexible work timings.",
  },
  {
    q: "How can I check the status of my application?",
    a: "Once you submit your application through our portal, our HR team will send an acknowledgement email within 24 hours. Selected candidates are invited for the next round within 5 business days.",
  },
];

export default function CareersClient() {
  // Search and Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [locFilter, setLocFilter] = useState("All");
  const [expFilter, setExpFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  // Modal drawer state
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [isGeneralApp, setIsGeneralApp] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // Form inputs state
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    portfolio: "",
    role: "",
    coverNote: "",
    resume: null as File | null,
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Filter jobs
  const filteredJobs = INITIAL_JOBS.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.snippet.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDept = deptFilter === "All" || job.department === deptFilter;
    const matchesLoc = locFilter === "All" || job.location.includes(locFilter);
    const matchesExp = expFilter === "All" || job.experience === expFilter;
    const matchesType = typeFilter === "All" || job.type === typeFilter;

    return matchesSearch && matchesDept && matchesLoc && matchesExp && matchesType;
  });

  const handleOpenModal = (job?: JobOpening) => {
    if (job) {
      setSelectedJob(job);
      setIsGeneralApp(false);
      setFormData((prev) => ({ ...prev, role: job.title }));
    } else {
      setSelectedJob(null);
      setIsGeneralApp(true);
      setFormData((prev) => ({ ...prev, role: "General Talent Pool" }));
    }
    setFormSubmitted(false);
    setFormErrors({});
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
    setIsGeneralApp(false);
    setFormSubmitted(false);
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = "Full name is required";
    if (!formData.email.trim()) errors.email = "Email address is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = "Enter a valid email address";
    if (!formData.phone.trim()) errors.phone = "Phone number is required";
    if (!formData.coverNote.trim()) errors.coverNote = "Please share a brief note about yourself";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setFormSubmitted(true);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.container}>
        <Breadcrumb
          title="Careers"
          subtitle="Join Our Team"
          items={[{ label: "Careers" }]}
          noContainer
        />
        {/* HERO SECTION */}
        <section className={styles.heroSection}>
          <div className={styles.heroContent}>
            <div className={styles.badge}>
              <Sparkles size={14} /> JOIN OUR TEAM
            </div>
            <h1 className={styles.heroTitle}>
              Build Your Career With <span className={styles.highlight}>Saraswatam</span>
            </h1>
            <p className={styles.heroDesc}>
              Empowering educators, authors, technology creators, and students to shape the future of Indian literature, competitive exam learning, and digital education.
            </p>
            <div className={styles.heroActionGroup}>
              <a href="#openings" className={styles.btnPrimary}>
                Explore Openings <ArrowRight size={16} />
              </a>
              <button
                onClick={() => handleOpenModal()}
                className={styles.btnSecondary}
              >
                <FileText size={16} /> General Application
              </button>
            </div>
          </div>
          <div className={styles.heroImageWrap}>
            <img
              src="/img/careers_hero_ai.jpg"
              alt="Saraswatam Team & Work Culture"
              className={styles.heroImg}
            />
          </div>
        </section>

        {/* WHY WORK WITH US */}
        <section className={styles.whySection}>
          <div className={styles.sectionHeaderCenter}>
            <h2 className={styles.sectionTitle}>Why Work At Saraswatam?</h2>
            <p className={styles.sectionSub}>
              We provide an enriching ecosystem where innovation meets literary excellence and student impact.
            </p>
          </div>
          <div className={styles.whyGrid}>
            {WHY_US_ITEMS.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className={styles.whyCard}>
                  <div className={styles.whyIconBadge}>
                    <IconComp size={24} />
                  </div>
                  <h3 className={styles.whyTitle}>{item.title}</h3>
                  <p className={styles.whyDesc}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* CURRENT OPENINGS & SEARCH FILTER */}
        <section id="openings" className={styles.openingsSection}>
          <div className={styles.sectionHeaderCenter}>
            <h2 className={styles.sectionTitle}>Current Job Openings</h2>
            <p className={styles.sectionSub}>
              Explore opportunities across Technology, Content Publishing, Graphic Design, and Student Support.
            </p>
          </div>

          {/* Filter Bar */}
          <div className={styles.filterBar}>
            {/* Search Input */}
            <div className={styles.searchBox}>
              <Search className={styles.searchIcon} size={18} />
              <input
                type="text"
                placeholder="Search job title, skill, or keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={styles.searchInput}
              />
            </div>

            {/* Department Filter */}
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="All">All Departments</option>
              <option value="Technology">Technology</option>
              <option value="Content">Content</option>
              <option value="Design">Design</option>
              <option value="Student Support">Student Support</option>
              <option value="Marketing">Marketing</option>
            </select>

            {/* Location Filter */}
            <select
              value={locFilter}
              onChange={(e) => setLocFilter(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="All">All Locations</option>
              <option value="Agra">Agra</option>
              <option value="Remote">Remote</option>
            </select>

            {/* Experience Filter */}
            <select
              value={expFilter}
              onChange={(e) => setExpFilter(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="All">All Experience</option>
              <option value="0-2 Years">0-2 Years</option>
              <option value="1-3 Years">1-3 Years</option>
            </select>

            {/* Job Type Filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="All">All Job Types</option>
              <option value="Full Time">Full Time</option>
              <option value="Part Time">Part Time</option>
            </select>
          </div>

          {/* Jobs Grid */}
          {filteredJobs.length > 0 ? (
            <div className={styles.jobsGrid}>
              {filteredJobs.map((job) => (
                <div key={job.id} className={styles.jobCard}>
                  <div>
                    <div className={styles.jobCardHeader}>
                      <div>
                        <h3 className={styles.jobTitle}>{job.title}</h3>
                        <div className={styles.jobMetaRow}>
                          <span className={styles.jobMetaItem}>
                            <MapPin size={14} /> {job.location}
                          </span>
                          <span className={styles.jobMetaItem}>
                            <Briefcase size={14} /> {job.type}
                          </span>
                          <span className={styles.jobMetaItem}>
                            <Clock size={14} /> {job.experience}
                          </span>
                        </div>
                      </div>
                      <span className={styles.deptBadge}>{job.department}</span>
                    </div>
                    <p className={styles.jobDescSnippet}>{job.snippet}</p>
                  </div>

                  <div className={styles.jobFooter}>
                    <span className={styles.postedText}>Posted {job.postedDate}</span>
                    <button
                      onClick={() => handleOpenModal(job)}
                      className={styles.btnPrimary}
                      style={{ padding: "8px 18px", fontSize: "13.5px" }}
                    >
                      View Details & Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.noJobsCard}>
              <Briefcase size={40} color="#94a3b8" style={{ marginBottom: "12px" }} />
              <h3 style={{ fontSize: "20px", fontWeight: "700", margin: "0 0 8px 0" }}>
                No matching positions found
              </h3>
              <p style={{ color: "#64748b", margin: "0 0 20px 0" }}>
                Try adjusting your search query or department filters.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setDeptFilter("All");
                  setLocFilter("All");
                  setExpFilter("All");
                  setTypeFilter("All");
                }}
                className={styles.btnSecondary}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>



        {/* WORK CULTURE GALLERY */}
        <section className={styles.cultureSection}>
          <div className={styles.sectionHeaderCenter}>
            <h2 className={styles.sectionTitle}>Life At Saraswatam</h2>
            <p className={styles.sectionSub}>
              A glimpse inside our publishing house, tech development hubs, and student community events.
            </p>
          </div>
          <div className={styles.cultureGrid}>
            {CULTURE_GALLERY.map((item, idx) => (
              <div key={idx} className={styles.cultureCard}>
                <img src={item.img} alt={item.title} className={styles.cultureImg} />
                <div className={styles.cultureOverlay}>{item.title}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CORE VALUES */}
        <section className={styles.valuesSection}>
          <div className={styles.sectionHeaderCenter}>
            <h2 className={styles.sectionTitle}>Our Core Values</h2>
            <p className={styles.sectionSub}>
              The foundational beliefs that guide our workplace culture and educational impact.
            </p>
          </div>
          <div className={styles.valuesGrid}>
            {VALUES_ITEMS.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div key={idx} className={styles.valueCard}>
                  <div className={styles.whyIconBadge}>
                    <IconComp size={22} />
                  </div>
                  <h3 className={styles.valueTitle}>{val.title}</h3>
                  <p className={styles.valueDesc}>{val.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className={styles.faqSection}>
          <div className={styles.sectionHeaderCenter}>
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
            <p className={styles.sectionSub}>
              Everything you need to know about joining team Saraswatam.
            </p>
          </div>
          <div className={styles.faqList}>
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className={styles.faqItem}>
                  <button
                    className={styles.faqQuestion}
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {isOpen && <div className={styles.faqAnswer}>{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </section>

        {/* FINAL CTA SECTION */}
        <section className={styles.finalCtaSection}>
          <h2 className={styles.finalCtaTitle}>
            Ready To Build The Future Of Education?
          </h2>
          <p className={styles.finalCtaSub}>
            Take the next step in your career with Saraswatam. Explore open roles or drop your resume today.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
            <a href="#openings" className={styles.btnPrimary}>
              Explore Openings <ArrowRight size={16} />
            </a>
            <button
              onClick={() => handleOpenModal()}
              className={styles.btnSecondary}
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.12)",
                color: "#ffffff",
                borderColor: "rgba(255, 255, 255, 0.3)",
                backdropFilter: "blur(4px)",
              }}
            >
              General Application
            </button>
          </div>
        </section>
      </div>

      {/* JOB DETAILS & APPLICATION MODAL DRAWER */}
      {(selectedJob || isGeneralApp) && (
        <div className={styles.modalOverlay} onClick={handleCloseModal}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div>
                <h2 style={{ fontSize: "20px", fontWeight: "800", margin: "0 0 4px 0" }}>
                  {isGeneralApp ? "General Talent Pool Application" : selectedJob?.title}
                </h2>
                <span className={styles.deptBadge}>
                  {isGeneralApp ? "All Departments" : `${selectedJob?.department} • ${selectedJob?.location}`}
                </span>
              </div>
              <button
                onClick={handleCloseModal}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#64748b",
                  padding: "4px",
                }}
              >
                <X size={24} />
              </button>
            </div>

            <div className={styles.modalBody}>
              {/* If job details exist and form not submitted, show details first */}
              {selectedJob && !formSubmitted && (
                <div style={{ background: "#f8fafc", padding: "20px", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
                  <h4 style={{ fontSize: "15px", fontWeight: "700", margin: "0 0 10px 0", color: "#0f172a" }}>
                    Key Responsibilities:
                  </h4>
                  <ul style={{ margin: "0 0 16px 0", paddingLeft: "20px", fontSize: "14px", color: "#4f536c", lineHeight: "1.6" }}>
                    {selectedJob.responsibilities.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>

                  <h4 style={{ fontSize: "15px", fontWeight: "700", margin: "0 0 10px 0", color: "#0f172a" }}>
                    Candidate Requirements:
                  </h4>
                  <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "14px", color: "#4f536c", lineHeight: "1.6" }}>
                    {selectedJob.requirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Form or Success message */}
              {formSubmitted ? (
                <div style={{ textAlign: "center", padding: "40px 20px" }}>
                  <CheckCircle2 size={56} color="#10b981" style={{ marginBottom: "16px" }} />
                  <h3 style={{ fontSize: "24px", fontWeight: "800", margin: "0 0 8px 0" }}>
                    Application Submitted Successfully!
                  </h3>
                  <p style={{ color: "#4f536c", fontSize: "15px", maxWidth: "480px", margin: "0 auto 24px auto" }}>
                    Thank you for applying to Saraswatam. Our talent acquisition team will review your details and get back to you within 3-5 business days.
                  </p>
                  <button onClick={handleCloseModal} className={styles.btnPrimary}>
                    Close Window
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontSize: "17px", fontWeight: "800", marginBottom: "16px", color: "#0f172a" }}>
                    Submit Your Application
                  </h3>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>
                        Full Name <span className={styles.required}>*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Rahul Sharma"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className={`${styles.input} ${formErrors.fullName ? styles.inputError : ""}`}
                      />
                      {formErrors.fullName && <span className={styles.errorText}>{formErrors.fullName}</span>}
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label}>
                        Email Address <span className={styles.required}>*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="rahul@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`${styles.input} ${formErrors.email ? styles.inputError : ""}`}
                      />
                      {formErrors.email && <span className={styles.errorText}>{formErrors.email}</span>}
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>
                        Phone Number <span className={styles.required}>*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={`${styles.input} ${formErrors.phone ? styles.inputError : ""}`}
                      />
                      {formErrors.phone && <span className={styles.errorText}>{formErrors.phone}</span>}
                    </div>

                    <div className={styles.formGroup}>
                      <label className={styles.label}>Portfolio / LinkedIn URL</label>
                      <input
                        type="url"
                        placeholder="https://linkedin.com/in/username"
                        value={formData.portfolio}
                        onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Selected Role / Position</label>
                    <input
                      type="text"
                      disabled
                      value={formData.role}
                      className={styles.input}
                      style={{ backgroundColor: "#e2e8f0", cursor: "not-allowed" }}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>
                      Cover Note / Why do you want to join Saraswatam? <span className={styles.required}>*</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Briefly describe your experience and passion for education..."
                      value={formData.coverNote}
                      onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                      className={`${styles.textarea} ${formErrors.coverNote ? styles.inputError : ""}`}
                    />
                    {formErrors.coverNote && <span className={styles.errorText}>{formErrors.coverNote}</span>}
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Upload Resume (PDF / DOCX)</label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setFormData({ ...formData, resume: e.target.files?.[0] || null })}
                      className={styles.input}
                    />
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px", marginTop: "24px" }}>
                    <button type="button" onClick={handleCloseModal} className={styles.btnSecondary}>
                      Cancel
                    </button>
                    <button type="submit" className={styles.btnPrimary}>
                      Submit Application <Send size={16} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
