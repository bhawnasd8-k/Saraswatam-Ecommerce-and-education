
import Link from "next/link";
import { ChevronRight, AlertCircle } from "lucide-react";
import styles from "./Disclaimer.module.css";

export default function DisclaimerPage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className={styles.heroContainer}>
        <div className={styles.heroContentWrapper}>
          {/* Left AI Artwork Card */}
          <div className={styles.leftVisualWrap}>
            <img
              src="/img/disclaimer_notice_ai.jpg"
              alt="Saraswatam Legal Notice AI Artwork"
              className={styles.leftVisualImg}
            />
          </div>

          {/* Center Typography */}
          <div className={styles.centerContent}>
            <div className={styles.badge}>
              <AlertCircle size={13} /> IMPORTANT INFORMATION
            </div>
            <h1 className={styles.title}>
              <span className={styles.highlight}>Disclaimer</span>
            </h1>
            <p className={styles.desc}>
              Please read the following information carefully before using the content and services available on our platform.
            </p>
            <nav className={styles.breadcrumbNav}>
              <Link href="/">Home</Link>
              <ChevronRight size={14} />
              <span>Disclaimer</span>
            </nav>
          </div>

          {/* Right AI Artwork Card */}
          <div className={styles.rightVisualWrap}>
            <img
              src="/img/disclaimer_info_ai.jpg"
              alt="Saraswatam Disclaimer Information AI Artwork"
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
                <AlertCircle size={15} /> Important Information
              </span>
              <h2 className={styles.cardTitle}> Disclaimer</h2>
              <p className={styles.cardSub}>
                Important legal information regarding SARASWATAM products & services.
              </p>
            </div>

            <div className="mb-5">
              <h3>Interpretation and Definitions</h3>

              <h5 className="mt-4">Interpretation</h5>
              <p>
                The words of which the initial letter is capitalized have meanings
                defined under the following conditions. The following definitions
                shall have the same meaning regardless of whether they appear in
                singular or in plural.
              </p>

              <h5 className="mt-4">Definitions</h5>
              <p>For the purposes of this Disclaimer:</p>

              <ul>
                <li>
                  <strong>Company</strong> (referred to as either &quot;the Company&quot;,
                  &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in this Disclaimer) refers to
                  www.saraswatam.com
                </li>

                <li>
                  <strong>Service</strong> refers to the Website and its contents.
                </li>

                <li>
                  <strong>You</strong> means the individual accessing the Service,
                  or the company, or other legal entity on behalf of which such
                  individual is accessing or using the Service, as applicable.
                </li>

                <li>
                  <strong>Website</strong> refers to saraswatam, accessible from
                  www.saraswatam.com
                </li>
              </ul>
            </div>

            <div className="mb-5">
              <h3>Disclaimer</h3>

              <p>
                The information provided on the Service is for general
                information purposes only.
              </p>

              <p>
                The Company assumes no responsibility for errors or omissions
                in the contents of the Service.
              </p>

              <p>
                In any event Company will not be liable for any special,
                direct, indirect, consequential, or incidental damages or any
                damages whatsoever, whether in an action of contract,
                negligence or other way, arising in any way due to the use of
                the Service or the contents of the Service. The Company
                reserves the right to make additions, deletions, or
                modifications of the contents on the Service at any time
                without prior notice.
              </p>

              <p>
                The Company does not warrant that the Service is free of
                viruses or other harmful components.
              </p>
            </div>

            <div className="mb-5">
              <h3>External Links Disclaimer</h3>

              <p>
                The Service may contain links to external websites that are
                not provided or maintained by us or through anyway affiliated
                with the Company.
              </p>

              <p>
                Please note that the Company does not provide guarantee of the
                accuracy, relevance, timeliness, or completeness of any
                information on these external websites.
              </p>

              <p>
                The links are being provided at portal as a convenience and
                for informational purposes only. They do not constitute an
                endorsement or an approval by the Saraswatam for any of the
                products, services or opinions of the corporation or
                organization or individual. The portal bears no responsibility
                for the accuracy, legality or content of the external site or
                for that of subsequent links. Contact the provider of
                external site for your query and answers to questions
                regarding particular content.
              </p>
            </div>

            <div className="mb-5">
              <h3>Errors and Omissions Disclaimer</h3>

              <p>
                The information provided in the Service is for information in
                general on the matters of interest only. Although, the Company
                takes every possible precaution to assure that the content of
                the Service is accurate and latest, yet there is possibility
                of error. In the changing nature of laws, rules and
                regulations, there is possibility of getting delay, omissions
                and inaccuracies in the information provided in the Service.
              </p>

              <p>
                The Company is not responsible for any errors or omissions, or
                for the results obtained from the use of this information.
              </p>
            </div>

            <div className="mb-5">
              <h3>Fair Use Disclaimer</h3>

              <p>
                The Company may use copyrighted material which has not always
                been specifically authorized by the copyright owner. The
                Company is making such material available for criticism,
                comment, news reporting, teaching, scholarship, or research.
              </p>

              <p>
                This website contains copyrighted material the use of which
                has not always been specifically authorized by the copyright
                owner. We are making such material available in our efforts to
                advance understanding. This constitutes a ‘fair use’ of any
                such copyrighted material as provided for in section 107 of
                the US Copyright Law. If you wish to use copyrighted material
                from the Service for your own purposes that go beyond fair
                use, You must obtain permission from the copyright owner.
              </p>
            </div>

            <div className="mb-5">
              <h3>Past Performance Disclaimer</h3>

              <p>
                Please remember that past performance may not be indicative of
                future results. Different types involve varying degrees of
                risk, and there can be no assurance that the future
                performance of any specific investment, investment strategy,
                or product made reference to directly or indirectly in this
                news letter (article), will be profitable, equal any
                corresponding indicated historical performance level(s), or be
                suitable for your portfolio. Due to various factors,
                including changing market conditions, the content may no
                longer be reflective of current opinions or positions.
              </p>
            </div>

            <div className="mb-5">
              <h3>Views Expressed Disclaimer</h3>

              <p>
                The Service may contain views and opinions of those of the
                authors which do not necessarily reflect the official policy
                or position of any other author, agency, organization,
                employer or company, including the Company.
              </p>

              <p>
                Comments published by users are their sole responsibility and
                the users will take full responsibility, liability and blame
                for any litigation that results from something written in or
                as a direct result of something written in a comment. The
                Company is not liable for any comment published by users and
                reserves the right to delete any comment for any reason
                whatsoever.
              </p>
            </div>

            <div className="mb-5">
              <h3>No Responsibility Disclaimer</h3>

              <p>
                The information on the Service is provided with the
                understanding that the Company is not herein engaged in
                rendering legal, accounting, tax, or other professional
                advice and services. As such, it should not be used as a
                substitute for consultation with professional accounting,
                tax, legal or other competent advisers.
              </p>

              <p>
                In no event shall the Company or its suppliers be liable for
                any special, incidental, indirect, or consequential damages
                whatsoever arising out of or in connection with your access or
                use or inability to access or use the Service.
              </p>
            </div>

            <div className="mb-5">
              <h3>Use at Your Own Risk Disclaimer</h3>

              <p>
                All information in the Service is provided &quot;as is&quot;, with no
                guarantee of completeness, accuracy, timeliness or of the
                results obtained from the use of this information, and without
                warranty of any kind, express or implied, including, but not
                limited to warranties of performance, merchantability and
                fitness for a particular purpose.
              </p>

              <p>
                The Company will not be liable to You or anyone else for any
                decision made or action taken in reliance on the information
                given by the Service or for any consequential, special or
                similar damages, even if advised of the possibility of such
                damages.
              </p>
            </div>

            <div>
              <h3>Contact Us</h3>

              <p>
                If you have any questions about this Disclaimer, You can
                contact Us:
              </p>

              <p className="mb-0">
                By visiting this page on our website:
                <a href="https://www.saraswatam.com/"><span> www.saraswatam.com</span></a>
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

