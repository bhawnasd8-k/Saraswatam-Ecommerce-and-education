
import Link from "next/link";
import { ChevronRight, ShieldCheck } from "lucide-react";
import styles from "./Privacy.module.css";

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className={styles.heroContainer}>
        <div className={styles.heroContentWrapper}>
          {/* Left AI Artwork Card */}
          <div className={styles.leftVisualWrap}>
            <img
              src="/img/privacy_shield_ai.jpg"
              alt="Saraswatam Data Privacy & Shield AI Artwork"
              className={styles.leftVisualImg}
            />
          </div>

          {/* Center Typography */}
          <div className={styles.centerContent}>
            <div className={styles.badge}>
              <ShieldCheck size={13} /> PRIVACY & SECURITY
            </div>
            <h1 className={styles.title}>
              Privacy <span className={styles.highlight}>Policy</span>
            </h1>
            <p className={styles.desc}>
              Learn how we collect, use and protect your information while you use our platform.
            </p>
            <nav className={styles.breadcrumbNav}>
              <Link href="/">Home</Link>
              <ChevronRight size={14} />
              <span>Privacy Policy</span>
            </nav>
          </div>

          {/* Right AI Artwork Card */}
          <div className={styles.rightVisualWrap}>
            <img
              src="/img/privacy_security_ai.jpg"
              alt="Saraswatam Digital Security & Key AI Artwork"
              className={styles.rightVisualImg}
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
                <ShieldCheck size={15} /> Privacy & Security
              </span>
              <h2 className={styles.cardTitle}>Privacy Policy</h2>
              <p className={styles.cardSub}>
                Privacy Policy and Data Protection guidelines for SARASWATAM
              </p>
            </div>

                {/* Introduction */}
                <div className="mb-5">
                  <h3>Privacy Policy</h3>

                  <p>
                    This Privacy Policy describes Our policies and procedures on
                    the collection, use and disclosure of Your information when
                    You use the Service and tells You about Your privacy rights
                    and how the law protects You.
                  </p>

                  <p>
                    We use Your Personal Data to provide and improve the
                    Service. By using the Service, You agree to the collection
                    and use of information in accordance with this Privacy
                    Policy.
                  </p>
                </div>

                {/* Interpretation */}
                <div className="mb-5">
                  <h3>Interpretation and Definitions</h3>

                  <h5 className="mt-4">Interpretation</h5>

                  <p>
                    The words of which the initial letter is capitalized have
                    meanings defined under the following conditions. The
                    following definitions shall have the same meaning regardless
                    of whether they appear in singular or in plural.
                  </p>

                  <h5 className="mt-4">Definitions</h5>

                  <ul>
                    <li><strong>Account:</strong> A unique account created for You to access our Service.</li>
                    <li><strong>Company:</strong> SARASWATAM.</li>
                    <li><strong>Cookies:</strong> Small files placed on Your device by a website.</li>
                    <li><strong>Country:</strong> Bihar, India.</li>
                    <li><strong>Device:</strong> Any device capable of accessing the Service.</li>
                    <li><strong>Personal Data:</strong> Any information relating to an identified or identifiable individual.</li>
                    <li><strong>Service:</strong> The Website.</li>
                    <li><strong>Service Provider:</strong> Third-party entities assisting in service delivery.</li>
                    <li><strong>Third-party Social Media Service:</strong> Social platforms used to access the Service.</li>
                    <li><strong>Usage Data:</strong> Data collected automatically from use of the Service.</li>
                    <li><strong>Website:</strong> SARASWATAM, accessible from www.saraswatam.com.</li>
                    <li><strong>You:</strong> The individual or entity using the Service.</li>
                  </ul>
                </div>

                {/* Data Collection */}
                <div className="mb-5">
                  <h3>Collecting and Using Your Personal Data</h3>

                  <h5>Personal Data</h5>

                  <p>
                    While using Our Service, We may ask You to provide certain
                    personally identifiable information including:
                  </p>

                  <ul>
                    <li>Email address</li>
                    <li>First and Last Name</li>
                    <li>Mobile Number</li>
                    <li>Address, City, State, Country, Pin Code</li>
                    <li>Usage Data</li>
                  </ul>

                  <h5 className="mt-4">Usage Data</h5>

                  <p>
                    Usage Data is collected automatically when using the
                    Service.
                  </p>

                  <p>
                    This may include IP address, browser type, browser version,
                    pages visited, time spent on pages, device identifiers,
                    operating system information and other diagnostic data.
                  </p>
                </div>

                {/* Cookies */}
                <div className="mb-5">
                  <h3>Tracking Technologies and Cookies</h3>

                  <p>
                    We use Cookies and similar tracking technologies to track
                    activity on Our Service and store certain information.
                  </p>

                  <h5 className="mt-4">Cookies or Browser Cookies</h5>

                  <p>
                    A cookie is a small file placed on Your Device. You can
                    instruct Your browser to refuse all Cookies or indicate when
                    a Cookie is being sent.
                  </p>

                  <h5 className="mt-4">Flash Cookies</h5>

                  <p>
                    Certain features may use Flash Cookies to collect and store
                    information about Your preferences or activity.
                  </p>

                  <h5 className="mt-4">Web Beacons</h5>

                  <p>
                    Certain sections of Our Service and emails may contain web
                    beacons used for website statistics and performance
                    monitoring.
                  </p>

                  <h5 className="mt-4">Cookie Types</h5>

                  <ul>
                    <li>Necessary / Essential Cookies</li>
                    <li>Cookies Policy Acceptance Cookies</li>
                    <li>Functionality Cookies</li>
                  </ul>
                </div>

                {/* Personal Data Use */}
                <div className="mb-5">
                  <h3>Use of Your Personal Data</h3>

                  <p>
                    The Company may use Personal Data for:
                  </p>

                  <ul>
                    <li>Providing and maintaining the Service.</li>
                    <li>Managing Your account.</li>
                    <li>Processing contracts and purchases.</li>
                    <li>Communicating via email, SMS or phone.</li>
                    <li>Providing offers, updates and promotional content.</li>
                    <li>Managing customer requests.</li>
                    <li>Business transfers and restructuring.</li>
                    <li>Analytics and service improvement.</li>
                  </ul>
                </div>

                {/* Sharing Data */}
                <div className="mb-5">
                  <h3>Sharing of Personal Information</h3>

                  <p>We may share Your information:</p>

                  <ul>
                    <li>With Service Providers.</li>
                    <li>For business transfers.</li>
                    <li>With affiliates.</li>
                    <li>With business partners.</li>
                    <li>With other users where applicable.</li>
                    <li>With Your consent.</li>
                  </ul>
                </div>

                {/* Retention */}
                <div className="mb-5">
                  <h3>Retention of Personal Data</h3>

                  <p>
                    We retain Personal Data only for as long as necessary to
                    fulfill legal obligations, resolve disputes, enforce
                    agreements and improve services.
                  </p>
                </div>

                {/* Transfer */}
                <div className="mb-5">
                  <h3>Transfer of Personal Data</h3>

                  <p>
                    Your information may be transferred to and maintained on
                    computers located outside Your jurisdiction where data
                    protection laws may differ.
                  </p>

                  <p>
                    By submitting Your information, You consent to such
                    transfers.
                  </p>
                </div>

                {/* Disclosure */}
                <div className="mb-5">
                  <h3>Disclosure of Personal Data</h3>

                  <h5>Business Transactions</h5>

                  <p>
                    Personal Data may be transferred in the event of a merger,
                    acquisition, or sale of assets.
                  </p>

                  <h5 className="mt-4">Law Enforcement</h5>

                  <p>
                    We may disclose Personal Data when required by law or valid
                    government requests.
                  </p>

                  <h5 className="mt-4">Other Legal Requirements</h5>

                  <ul>
                    <li>Comply with legal obligations.</li>
                    <li>Protect Company rights and property.</li>
                    <li>Prevent wrongdoing.</li>
                    <li>Protect users and public safety.</li>
                    <li>Protect against legal liability.</li>
                  </ul>
                </div>

                {/* Security */}
                <div className="mb-5">
                  <h3>Security of Your Personal Data</h3>

                  <p>
                    While We strive to use commercially acceptable means to
                    protect Your Personal Data, no method of transmission or
                    storage is 100% secure.
                  </p>
                </div>

                {/* Service Providers */}
                <div className="mb-5">
                  <h3>Detailed Information on Processing</h3>

                  <p>
                    Third-party service providers may collect, store, process,
                    and transfer information according to their own privacy
                    policies.
                  </p>

                  <p>
                    We may also use third-party providers for service
                    performance, analytics, and improvement.
                  </p>
                </div>

                {/* External Links */}
                <div className="mb-5">
                  <h3>Links to Other Websites</h3>

                  <p>
                    Our Service may contain links to third-party websites. We
                    are not responsible for the content, privacy practices or
                    policies of those websites.
                  </p>
                </div>

                {/* Changes */}
                <div className="mb-5">
                  <h3>Changes to This Privacy Policy</h3>

                  <p>
                    We may update this Privacy Policy from time to time.
                    Changes become effective when posted on this page.
                  </p>

                  <p>
                    Users are encouraged to review this page periodically.
                  </p>
                </div>

                {/* Contact */}
                <div>
                  <h3>Contact Us</h3>

                  <p>
                    If you have any questions about this Privacy Policy, You can
                    contact us:
                  </p>

                  <p>
                    <strong>Email:</strong> saaraswatam@gmail.com
                  </p>

                  <p className="mb-0">
                    Privacy Policy for www.saraswatam.com
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      );
    }
