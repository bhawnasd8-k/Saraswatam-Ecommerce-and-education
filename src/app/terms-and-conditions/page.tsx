import Link from "next/link";
import { ChevronRight, FileText } from "lucide-react";
import styles from "./Terms.module.css";

export default function TermsAndConditionsPage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className={styles.heroContainer}>
        <div className={styles.heroContentWrapper}>
          {/* Left Book Stack AI Artwork */}
          <div className={styles.leftBookWrap}>
            <img
              src="/img/terms_books_ai.jpg"
              alt="Saraswatam Literature & Books AI Artwork"
              className={styles.leftBookImg}
            />
          </div>

          {/* Center Content */}
          <div className={styles.centerContent}>
            <div className={styles.badge}>
              <FileText size={13} /> LEGAL INFORMATION
            </div>
            <h1 className={styles.title}>
              Terms & <span className={styles.highlight}>Conditions</span>
            </h1>
            <p className={styles.desc}>
              Please read these terms carefully before using our website and services.
            </p>
            <nav className={styles.breadcrumbNav}>
              <Link href="/">Home</Link>
              <ChevronRight size={14} />
              <span>Terms & Conditions </span>
            </nav>
          </div>

          {/* Right Legal Scales AI Artwork */}
          <div className={styles.rightBookWrap}>
            <img
              src="/img/terms_legal_ai.jpg"
              alt="Saraswatam Legal & Justice AI Artwork"
              className={styles.rightBookImg}
            />
          </div>
        </div>
      </section>

      {/* CONTENT SECTION WITH OVERLAPPING CARD */}
      <section className={styles.contentSection}>
        <div className={styles.contentContainer}>
          <div className={styles.card}>
            {/* Card Header Transition */}
            <div className={styles.cardHeader}>
              <span className={styles.cardTagline}>
                <FileText size={15} /> Legal Information
              </span>
              <h2 className={styles.cardTitle}>Terms and Conditions</h2>
              <p className={styles.cardSub}>
                Please read these terms and conditions carefully before using Our Service.
              </p>
            </div>

            <div className="mb-5">
              <h3>Interpretation and Definitions</h3>

              <h5 className="mt-4">Interpretation</h5>

              <p>
                The words of which the initial letter is capitalized have
                meanings defined under the following conditions. These
                definitions shall have the same meaning regardless of
                whether they appear in singular or plural form.
              </p>

              <h5 className="mt-4">Definitions</h5>

              <ul>
                <li>
                  <strong>Affiliate:</strong> An entity that controls, is
                  controlled by, or is under common control with a party.
                </li>
                <li>
                  <strong>Country:</strong> Bihar, Delhi, India.
                </li>
                <li>
                  <strong>Company:</strong> SARASWATAM, Head Quarter –
                  Fatwah, Patna, Bihar and Regional Office – Delhi.
                </li>
                <li>
                  <strong>Device:</strong> Any device capable of accessing
                  the Service such as a computer, mobile phone, or tablet.
                </li>
                <li>
                  <strong>Service:</strong> The Website.
                </li>
                <li>
                  <strong>Terms and Conditions:</strong> The complete
                  agreement between You and the Company regarding the use
                  of the Service.
                </li>
                <li>
                  <strong>Third-Party Social Media Service:</strong>
                  Third-party services or content made available through
                  the Service.
                </li>
                <li>
                  <strong>Website:</strong> SARASWATAM accessible from
                  www.saraswatam.com.
                </li>
                <li>
                  <strong>You:</strong> The individual, company or legal
                  entity accessing or using the Service.
                </li>
              </ul>
            </div>

            <div className="mb-5">
              <h3>Acknowledgment</h3>

              <p>
                These Terms and Conditions govern the use of this Service
                and form the agreement between You and the Company.
              </p>

              <p>
                Your access to and use of the Service is conditioned upon
                Your acceptance of and compliance with these Terms and
                Conditions.
              </p>

              <p>
                These Terms apply to all visitors, users, and others who
                access or use the Service.
              </p>

              <p>
                By accessing or using the Service, You agree to be bound
                by these Terms and Conditions. If You disagree with any
                part of these Terms, You may not access the Service.
              </p>

              <p>
                You represent that You are over the age of 12 years.
              </p>

              <p>
                Your access to and use of the Service is also conditioned
                on Your acceptance of the Company&apos;s Privacy Policy.
                Please read the Privacy Policy carefully before using
                Our Service.
              </p>
            </div>

            <div className="mb-5">
              <h3>Links to Other Websites</h3>

              <p>
                Our Service may contain links to third-party websites or
                services that are not owned or controlled by the Company.
              </p>

              <p>
                These links are provided only for convenience and
                informational purposes and do not imply endorsement or
                approval of any products, services, or opinions.
              </p>

              <p>
                The Company has no control over and assumes no
                responsibility for the content, privacy policies, or
                practices of any third-party websites or services.
              </p>

              <p>
                We strongly advise You to read the terms, conditions, and
                privacy policies of any third-party websites that You
                visit.
              </p>
            </div>

            <div className="mb-5">
              <h3>Termination</h3>

              <p>
                We may terminate or suspend Your access immediately,
                without prior notice or liability, for any reason,
                including if You breach these Terms and Conditions.
              </p>

              <p>
                Upon termination, Your right to use the Service will cease
                immediately.
              </p>
            </div>

            <div className="mb-5">
              <h3>Limitation of Liability</h3>

              <p>
                The total liability of the Company and its suppliers under
                any provision of these Terms shall be limited to the amount
                actually paid by You through the Service.
              </p>

              <p>
                To the maximum extent permitted by applicable law, neither
                the Company nor its suppliers shall be liable for any
                special, incidental, indirect, consequential, or punitive
                damages including loss of profits, loss of data, business
                interruption, personal injury, or loss of privacy.
              </p>

              <p>
                In jurisdictions where such exclusions are not permitted,
                liability shall be limited to the greatest extent allowed
                by law.
              </p>
            </div>

            <div className="mb-5">
              <h3>&quot;AS IS&quot; and &quot;AS AVAILABLE&quot; Disclaimer</h3>

              <p>
                The Service is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot;
                basis without warranties of any kind.
              </p>

              <p>
                The Company expressly disclaims all warranties, whether
                express, implied, statutory, or otherwise, including
                warranties of merchantability, fitness for a particular
                purpose, title, and non-infringement.
              </p>

              <p>
                The Company does not guarantee that the Service will be
                uninterrupted, secure, error-free, or free from viruses,
                malware, or other harmful components.
              </p>

              <p>
                Certain jurisdictions may not allow the exclusion of some
                warranties, therefore some limitations may not apply to
                You.
              </p>
            </div>

            <div className="mb-5">
              <h3>Governing Law</h3>

              <p>
                These Terms shall be governed by and interpreted in
                accordance with the laws of India, excluding conflict of
                law provisions.
              </p>

              <p>
                Your use of the Service may also be subject to other
                applicable Indian laws and regulations.
              </p>
            </div>

            <div className="mb-5">
              <h3>Disputes Resolution</h3>

              <p>
                If You have any concern or dispute regarding the Service,
                You agree to first attempt to resolve the matter
                informally by contacting the Company.
              </p>
            </div>

            <div className="mb-5">
              <h3>Severability and Waiver</h3>

              <h5 className="mt-4">Severability</h5>

              <p>
                If any provision of these Terms is found to be invalid or
                unenforceable, the remaining provisions shall remain in
                full force and effect.
              </p>

              <h5 className="mt-4">Waiver</h5>

              <p>
                Failure to enforce any right or provision under these
                Terms shall not constitute a waiver of such right or
                provision.
              </p>
            </div>

            <div className="mb-5">
              <h3>Translation Interpretation</h3>

              <p>
                These Terms and Conditions may be translated into other
                languages for convenience.
              </p>

              <p>
                In the event of any conflict or dispute, the original
                English version shall prevail.
              </p>
            </div>

            <div className="mb-5">
              <h3>Changes to These Terms and Conditions</h3>

              <p>
                We reserve the right to modify or replace these Terms at
                any time at Our sole discretion.
              </p>

              <p>
                If a revision is material, We will make reasonable efforts
                to provide notice before the updated Terms become
                effective.
              </p>

              <p>
                You are advised to review these Terms periodically. Your
                continued use of the Service after changes are posted
                constitutes acceptance of those changes.
              </p>

              <p>
                If You do not agree to the revised Terms, You should stop
                using the Website and Service.
              </p>
            </div>

            <div>
              <h3>Contact Us</h3>

              <p>
                If You have any questions regarding these Terms and
                Conditions, You can contact Us:
              </p>

              <p>
                By visiting our website:
                <br />
                <strong>www.saraswatam.com</strong>
              </p>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}