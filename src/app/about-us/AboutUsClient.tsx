"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./AboutUs.module.css";

export default function AboutUsClient() {
  return (
    <div className={styles.aboutPage}>
      {/* ====================================================================
          1. HERO SECTION & BREADCRUMB
         ==================================================================== */}
      <section className={styles.heroSection}>
        <div className={styles.container}>
          {/* Breadcrumb */}
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/" className={styles.breadcrumbLink}>
              Home
            </Link>
            <span className={styles.breadcrumbSeparator}>→</span>
            <span>About Us</span>
          </nav>

          <div className={styles.heroGrid}>
            <div>
              <div className={styles.badge}>
                <span>✨ ABOUT SARASWATAM</span>
              </div>
              <h1 className={styles.heroHeading}>
                Empowering Learning Through Technology
              </h1>
              <p className={styles.heroDescription}>
                Blended learning, digital education and accessible knowledge
                for every learner.
              </p>
            </div>

            <div className={styles.heroVisualCard}>
              <Image
                src="/img/about_hero_ai.jpg"
                alt="Empowering Learning Through Technology - Saraswatam"
                width={600}
                height={360}
                className={styles.heroImage}
                priority
              />
              <div className={styles.floatingTag}>
                <span className={styles.floatingTagDot}></span>
                <span>Interactive E-Learning & 21st Century Skills</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          STATISTICS BAR (KEY HIGHLIGHTS)
         ==================================================================== */}
      <div className={styles.container}>
        <div className={styles.statsSection}>
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>2018</div>
              <div className={styles.statLabel}>Founded</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>Blended</div>
              <div className={styles.statLabel}>Learning Approach</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>Digital</div>
              <div className={styles.statLabel}>Education</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>Accessible</div>
              <div className={styles.statLabel}>Learning</div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.container}>
        {/* ====================================================================
            2. ABOUT SARASWATAM / WELCOME SECTION
           ==================================================================== */}
        <section className={styles.welcomeSection}>
          <div className={styles.welcomeGrid}>
            <div className={styles.imageCardWrapper}>
              <div className={styles.welcomeImageCard}>
                <Image
                  src="/img/about_welcome_ai.jpg"
                  alt="Welcome to Saraswatam - Blended Learning Classroom"
                  width={600}
                  height={400}
                  className={styles.welcomeImage}
                />
              </div>
              <div className={styles.welcomeBadge}>
                Since 2018
                <br />
                <span style={{ fontSize: "0.8rem", opacity: 0.9 }}>
                  Pioneer in Education
                </span>
              </div>
            </div>

            <div>
              <div className={styles.badge}>
                <span>WELCOME TO SARASWATAM</span>
              </div>
              <h2 className={styles.sectionHeading}>Welcome to SARASWATAM</h2>
              <p className={styles.leadParagraph}>
                Saraswatam portal is a collaborative initiative to provide
                Blended Learning opportunities into a regular learning. The
                portal purports to prepare teacher and teacher educator equipped
                with the necessary skills and competencies for the 21st century
                and to break the barriers teenagers and adults have towards
                learning, today’s online courses and learning engagements strive
                to make the best use of technology such as Smart Phones and
                Tablets to disseminate byte-sized learning nuggets.
              </p>

              <div className={styles.featureCheckList}>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>✓</div>
                  <span>21st Century Educator Competencies & Skills</span>
                </div>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>✓</div>
                  <span>Smart Phone & Tablet Optimized Learning</span>
                </div>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>✓</div>
                  <span>Byte-Sized Micro Learning Nuggets</span>
                </div>
                <div className={styles.checkItem}>
                  <div className={styles.checkIcon}>✓</div>
                  <span>Breaking Barriers for Teenagers & Adults</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. OUR APPROACH TO LEARNING
           ==================================================================== */}
        <section className={styles.approachSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeaderCenter}>
              <div className={styles.badge}>OUR METHODOLOGY</div>
              <h2 className={styles.sectionHeading}>Our Approach to Learning</h2>
              <p className={styles.approachIntro}>
                Content is also tailored to suit each niche learner segment.
                E-Learning is also leveraged to complement Instructor-Led
                Training Modules, so that a learners get the best of both
                worlds and are able to quickly apply their newly acquired
                skills, on-the-job.
              </p>
            </div>

            <div className={styles.cardsGrid4}>
              <div className={styles.approachCard}>
                <div className={styles.cardIconBox}>📱</div>
                <h3 className={styles.cardTitle}>Technology Enabled</h3>
                <p className={styles.cardDesc}>
                  Learning through modern digital devices such as smartphones
                  and tablets.
                </p>
              </div>

              <div className={styles.approachCard}>
                <div className={styles.cardIconBox}>🎓</div>
                <h3 className={styles.cardTitle}>Blended Learning</h3>
                <p className={styles.cardDesc}>
                  Combining e-learning with instructor-led learning for a better
                  learning experience.
                </p>
              </div>

              <div className={styles.approachCard}>
                <div className={styles.cardIconBox}>⚡</div>
                <h3 className={styles.cardTitle}>Byte-Sized Learning</h3>
                <p className={styles.cardDesc}>
                  Focused learning nuggets designed for easier and faster
                  learning.
                </p>
              </div>

              <div className={styles.approachCard}>
                <div className={styles.cardIconBox}>🌍</div>
                <h3 className={styles.cardTitle}>Accessible Learning</h3>
                <p className={styles.cardDesc}>
                  Learning opportunities without geographical limitations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            4. WHY E-LEARNING
           ==================================================================== */}
        <section className={styles.whySection}>
          <div className={styles.sectionHeaderCenter}>
            <div className={styles.badge}>KEY ADVANTAGES</div>
            <h2 className={styles.sectionHeading}>Why E-Learning?</h2>
            <p className={styles.approachIntro}>
              The benefits of e-learning are multi-fold. Some well-known and
              acknowledged benefits include faster delivery, lower costs, more
              effective learning and no-geographical constraints.
            </p>
          </div>

          <div className={styles.whyCardGrid}>
            <div className={styles.whyCard}>
              <span className={styles.whyIcon}>🚀</span>
              <h3 className={styles.cardTitle}>Faster Delivery</h3>
              <p className={styles.cardDesc}>
                Rapid dissemination of byte-sized nuggets allowing learners to
                acquire skills at their own pace without delays.
              </p>
            </div>

            <div className={styles.whyCard}>
              <span className={styles.whyIcon}>💰</span>
              <h3 className={styles.cardTitle}>Lower Costs</h3>
              <p className={styles.cardDesc}>
                High-quality educational resources accessible without heavy
                financial burdens for students and teachers.
              </p>
            </div>

            <div className={styles.whyCard}>
              <span className={styles.whyIcon}>🎯</span>
              <h3 className={styles.cardTitle}>Effective Learning</h3>
              <p className={styles.cardDesc}>
                Higher retention rates through interactive digital modules,
                self-assessment tools, and practical exercises.
              </p>
            </div>

            <div className={styles.whyCard}>
              <span className={styles.whyIcon}>🌐</span>
              <h3 className={styles.cardTitle}>No Geographical Constraints</h3>
              <p className={styles.cardDesc}>
                Breaking physical boundaries to bring top-tier educational
                materials directly to urban centers and remote rural villages.
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            5. OUR JOURNEY (TIMELINE)
           ==================================================================== */}
        <section className={styles.journeySection}>
          <div className={styles.sectionHeaderCenter} style={{ marginBottom: "32px" }}>
            <div className={styles.badge}>MILESTONES & HISTORY</div>
            <h2 className={styles.sectionHeading}>Our Journey</h2>
          </div>

          <div className={styles.journeyBox}>
            <div className={styles.journeyYearBadge}>
              <div className={styles.yearNumber}>2018</div>
              <div className={styles.yearText}>Founded</div>
            </div>

            <div className={styles.journeyContent}>
              <p className={styles.journeyParagraph}>
                <strong>Saraswatam was founded in the year 2018</strong> with
                the intention to fulfill the requirements of students in present
                day scenario through E-learning in the state of Bihar.
              </p>
              <p className={styles.journeyParagraph}>
                After covering a long way from its starting, its founder has a
                passion to facilitate the best option in the field of education
                around the globe.
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            6. OUR MISSION & 7. REACHING EVERY LEARNER
           ==================================================================== */}
        <div className={styles.splitSection}>
          {/* Our Mission */}
          <div className={styles.missionGrid}>
            <div>
              <div className={styles.badge}>CORE PURPOSE</div>
              <h2 className={styles.sectionHeading}>Our Mission</h2>
              <p className={styles.leadParagraph}>
                Saraswatam wills to provide all the needed opportunity to make
                yourself ready to quench your thirst of learning, will make you
                eligible for getting job, conduct research work and expedite
                your knowledge.
              </p>

              <div className={styles.missionPillars}>
                <div className={styles.pillarCard}>
                  <span className={styles.pillarIcon}>🎓</span>
                  <span>Quench Thirst of Learning</span>
                </div>
                <div className={styles.pillarCard}>
                  <span className={styles.pillarIcon}>💼</span>
                  <span>Job Eligibility & Skills</span>
                </div>
                <div className={styles.pillarCard}>
                  <span className={styles.pillarIcon}>🔬</span>
                  <span>Conduct Research Work</span>
                </div>
                <div className={styles.pillarCard}>
                  <span className={styles.pillarIcon}>⚡</span>
                  <span>Expedite Knowledge</span>
                </div>
              </div>
            </div>

            <div>
              <Image
                src="/img/learn-anytime-anywhere.jpg"
                alt="Saraswatam Mission - Educational Growth"
                width={550}
                height={320}
                className={styles.sideImage}
              />
            </div>
          </div>

          {/* Reaching Every Learner */}
          <div className={styles.boundariesGrid}>
            <div>
              <Image
                src="/img/buy-book-learn-free-hero.jpg"
                alt="Learning Without Boundaries - Remote Education"
                width={550}
                height={320}
                className={styles.sideImage}
              />
            </div>

            <div>
              <div className={styles.badge}>ACCESSIBILITY FOR ALL</div>
              <h2 className={styles.sectionHeading}>
                Learning Without Boundaries
              </h2>
              <p className={styles.leadParagraph}>
                We, also wish to reach out the remote areas which are generally
                untouched even in this digital world like remote villages through
                our website.
              </p>

              <div className={styles.boundariesTags}>
                <span className={styles.tagPill}>🌐 Remote Learning</span>
                <span className={styles.tagPill}>📱 Digital Accessibility</span>
                <span className={styles.tagPill}>🏡 Rural Education</span>
                <span className={styles.tagPill}>
                  ✨ Equal Learning Opportunities
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ====================================================================
            8. OUR VISION SECTION
           ==================================================================== */}
        <section className={styles.visionSection}>
          <span className={styles.visionQuoteIcon}>“</span>
          <h2 className={styles.visionHeading}>Our Vision</h2>
          <p className={styles.visionText}>
            We hope that this platform and its contents help and guide you as a{" "}
            <span className={styles.mahaguruHighlight}>
              E-Learning Mahaguru
            </span>{" "}
            which makes your future goals more accessible and effective.
          </p>
        </section>

        {/* ====================================================================
            9. HELP US IMPROVE (COMMUNITY & SUGGESTIONS)
           ==================================================================== */}
        <section className={styles.ctaSection}>
          <h2 className={styles.ctaHeading}>Help Us Improve</h2>
          <p className={styles.ctaText}>
            We would welcome your suggestions and ideas to make it more
            suitable for you.
          </p>
          <Link href="/important-links" className={styles.ctaBtn}>
            <span>Share Your Suggestions</span>
            <span style={{ fontSize: "1.1rem" }}>→</span>
          </Link>
        </section>
      </div>
    </div>
  );
}
