
import Link from "next/link";
import { ChevronRight, RotateCcw, Headset } from "lucide-react";
import styles from "./Returns.module.css";

export default function ReturnRefundPolicyPage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className={styles.heroContainer}>
        <div className={styles.heroContentWrapper}>
          {/* Left Visual Artwork Card */}
          <div className={styles.leftVisualWrap}>
            <img
              src="/img/returns_refund_ai.jpg"
              alt="Saraswatam Return & Refund Guarantee AI Artwork"
              className={styles.leftVisualImg}
            />
          </div>

          {/* Center Typography */}
          <div className={styles.centerContent}>
            <div className={styles.badge}>
              <Headset size={13} /> CUSTOMER SUPPORT
            </div>
            <h1 className={styles.title}>
              Return & <span className={styles.highlight}>Refund Policy</span>
            </h1>
            <p className={styles.desc}>
              Understand our return, replacement and refund process with complete clarity.
            </p>
            <nav className={styles.breadcrumbNav}>
              <Link href="/">Home</Link>
              <ChevronRight size={14} />
              <span>Return & Refund Policy</span>
            </nav>
          </div>

          {/* Right Satisfaction Guarantee AI Artwork Card */}
          <div className={styles.rightVisualWrap}>
            <img
              src="/img/returns_refund_right_ai.jpg"
              alt="Saraswatam Satisfaction Guarantee AI Artwork"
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
                <RotateCcw size={15} /> Returns & Refunds
              </span>
              <h2 className={styles.cardTitle}>Return and Refund Policy</h2>
              <p className={styles.cardSub}>
                Return and Refund Policy for SARASWATAM Educational Bookstore
              </p>
            </div>

                <div className="mb-5">
                  <h3>Introduction</h3>

                  <p>
                    Thank you for shopping at www.saraswatam.com.
                  </p>

                  <p>
                    If, for any reason, You are not completely satisfied with a
                    purchase, We invite You to review our policy on refunds and
                    returns.
                  </p>

                  <p>
                    The following terms are applicable for any products that You
                    purchase with Us.
                  </p>
                </div>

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
                    <li>
                      <strong>Company:</strong> SARASWATAM
                    </li>
                    <li>
                      <strong>Goods:</strong> Items offered for sale on the Service.
                    </li>
                    <li>
                      <strong>Orders:</strong> A request by You to purchase Goods from Us.
                    </li>
                    <li>
                      <strong>Service:</strong> The Website.
                    </li>
                    <li>
                      <strong>Website:</strong> SARASWATAM, accessible from
                      www.saraswatam.com
                    </li>
                    <li>
                      <strong>You:</strong> The individual, company, or legal
                      entity accessing or using the Service.
                    </li>
                  </ul>
                </div>

                <div className="mb-5">
                  <h3>Your Order Cancellation Rights</h3>

                  <p>
                    You are eligible for a refund within 7 days if You are
                    dissatisfied with Your purchase due to an error or if Your
                    order does not arrive.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>Incorrect / Damaged Product</h3>

                  <p>
                    You are eligible for a full refund of the purchase price if
                    Your return is the result of an error, including receiving
                    the incorrect book or a damaged product.
                  </p>

                  <p>
                    To receive a refund, You must return the item directly to
                    the bookseller within 7 days of the estimated delivery date
                    and in the same condition in which it was received.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>Order Did Not Arrive</h3>

                  <p>
                    You are eligible for a full refund of the purchase price,
                    including shipping costs, if Your order has not arrived by
                    the Estimated Delivery Date and up to 7 days thereafter.
                  </p>

                  <p>
                    If tracking information provided by the portal indicates the
                    item has arrived, the refund request will be considered
                    invalid.
                  </p>

                  <p>
                    A refund request for the reason “Item Did Not Arrive” will
                    automatically complete 7 days after the request is initiated
                    through Your Saraswatam account.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>Partial Refunds</h3>

                  <p>
                    If You are dissatisfied with Your purchase but wish to keep
                    the book, You may negotiate a partial refund with the
                    bookseller for an amount agreed upon by both parties.
                  </p>

                  <p>
                    Partial refunds may apply to the book price, shipping
                    charges, or both.
                  </p>

                  <p>
                    Please note that while a partial refund may be requested,
                    the bookseller is not obligated to approve such a request.
                  </p>

                  <p>
                    Return shipping is calculated as equal to the original
                    shipping cost and, when refundable, is added to the refund
                    after the seller receives the returned book.
                  </p>

                  <p>
                    Return shipping labels are not provided.
                  </p>

                  <p>
                    Refunds will be processed to the original payment method
                    once the bookseller receives the returned book.
                  </p>

                  <p>
                    We strongly recommend using a trackable shipping method. If
                    the returned book does not arrive and tracking cannot be
                    provided, the refund request may be cancelled.
                  </p>

                  <p>
                    Once a return or refund request has been cancelled, another
                    request cannot be submitted for the same order.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>How to Request a Cancellation</h3>

                  <p>
                    To exercise Your right of cancellation, You must inform Us
                    of Your decision through a clear statement.
                  </p>

                  <p>
                    You may contact Us through:
                  </p>

                  <ul>
                    <li>Email: saaraswatam@gmail.com</li>
                    <li>Website: www.saraswatam.com</li>
                    <li>Phone: 7669697444, 7669695222</li>
                  </ul>

                  <p>
                    We will reimburse You within 3 working days from the date on
                    which We receive the returned Goods.
                  </p>

                  <p>
                    Refunds will be issued using the same payment method used
                    for the original order.
                  </p>

                  <p>
                    The buyer is responsible for return shipping and insurance
                    costs.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>Conditions for Returns</h3>

                  <p>
                    To be eligible for a return:
                  </p>

                  <ul>
                    <li>The Goods must have been purchased within the last 7 days.</li>
                    <li>The Goods must be in original packaging and proper condition.</li>
                  </ul>

                  <h5 className="mt-4">
                    The following Goods cannot be returned:
                  </h5>

                  <ul>
                    <li>Goods made to Your specifications or personalized items.</li>
                    <li>Goods that deteriorate rapidly or have expired.</li>
                    <li>
                      Goods not suitable for return due to health protection or
                      hygiene reasons after being unsealed.
                    </li>
                    <li>
                      Goods that have become inseparably mixed with other items
                      after delivery.
                    </li>
                  </ul>

                  <p>
                    We reserve the right to refuse returns that do not meet the
                    above conditions.
                  </p>

                  <p>
                    Only regular-priced Goods may be refunded. Sale items are
                    generally not eligible for refunds, except where required by
                    applicable law.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>Returning Goods</h3>

                  <p>
                    You are responsible for the cost and risk of returning the
                    Goods to Us.
                  </p>

                  <p>
                    Return Address:
                  </p>

                  <p>
                    <strong>
                      Parimal Publications,
                      <br />
                      27/28 & 22/3, Shakti Nagar,
                      <br />
                      Delhi, India
                    </strong>
                  </p>

                  <p>
                    We cannot be held responsible for Goods damaged or lost
                    during return shipment.
                  </p>

                  <p>
                    We recommend using an insured and trackable shipping
                    service.
                  </p>

                  <p>
                    Refunds cannot be processed without actual receipt of the
                    Goods or proof of successful return delivery.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>Shipping Policy</h3>

                  <p>
                    Products will generally be delivered within three working
                    days, subject to availability and courier service coverage.
                  </p>
                </div>

                <div>
                  <h3>Contact Us</h3>

                  <p>
                    If You have any questions about our Return and Refund
                    Policy, please contact Us:
                  </p>

                  <ul>
                    <li>Email: saaraswatam@gmail.com</li>
                    <li>Phone: 7669697444, 7669695222</li>
                  </ul>

                  <p className="mb-0">
                    Return and Refund Policy for SARASWATAM
                  </p>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }