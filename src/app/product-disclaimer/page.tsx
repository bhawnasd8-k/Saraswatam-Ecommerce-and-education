

import Link from "next/link";
import { ChevronRight, Truck, Package } from "lucide-react";
import styles from "./Shipping.module.css";

export default function ProductPriceDisclaimerPage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className={styles.heroContainer}>
        <div className={styles.heroContentWrapper}>
          {/* Left AI Artwork Card */}
          <div className={styles.leftVisualWrap}>
            <img
              src="/img/shipping_parcel_ai.jpg"
              alt="Saraswatam Bookstore Parcel AI Artwork"
              className={styles.leftVisualImg}
            />
          </div>

          {/* Center Typography */}
          <div className={styles.centerContent}>
            <div className={styles.badge}>
              <Truck size={13} /> DELIVERY INFORMATION
            </div>
            <h1 className={styles.title}>
              Shipping <span className={styles.highlight}>Policy</span>
            </h1>
            <p className={styles.desc}>
              Find important information about order processing, shipping and delivery of your books and products.
            </p>
            <nav className={styles.breadcrumbNav}>
              <Link href="/">Home</Link>
              <ChevronRight size={14} />
              <span>Shipping Policy</span>
            </nav>
          </div>

          {/* Right AI Artwork Card */}
          <div className={styles.rightVisualWrap}>
            <img
              src="/img/shipping_delivery_ai.jpg"
              alt="Saraswatam Delivery Pin AI Artwork"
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
                <Package size={15} /> Shipping & Delivery
              </span>
              <h2 className={styles.cardTitle}>Pricing & Shipping Policy</h2>
              <p className={styles.cardSub}>
                Product Price & Shipping Policy for SARASWATAM Educational Bookstore
              </p>
            </div>

                <div className="mb-5">
                  <h3>Product Price Disclaimer</h3>

                  <p>
                    We carefully check pricing and product specifications,
                    but occasionally errors can occur. Therefore, we reserve
                    the right to change both pricing and product specifications
                    without prior notice.
                  </p>

                  <p>
                    We are not responsible for customer pricing errors.
                    Some variations between product images and actual products
                    may occur. Some products listed on the website may be
                    non-stock items.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>Price Changes</h3>

                  <p>
                    Prices may be changed at any time without further notice.
                  </p>

                  <p>
                    Prices displayed on our website are subject to change
                    without notice. Prices may vary due to customized
                    products, special client requirements, increases in
                    imported product costs, raw material costs, taxes,
                    shipping expenses, or currency fluctuations.
                  </p>

                  <p>
                    If you have ordered but not yet paid for a product,
                    we guarantee the quoted price for one month from the
                    date the order was placed through the portal.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>Prices Listed on Other Websites</h3>

                  <p>
                    We sell our products through a number of different
                    online channels and marketplaces. We cannot always
                    control when those platforms update their pricing
                    information.
                  </p>

                  <p>
                    Therefore, we reserve the right not to accept a price
                    listed on any website other than our own where a product
                    is displayed at an incorrect price due to typographical,
                    photographic, technical, or pricing information errors.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>Minimum Advertised Price (MAP)</h3>

                  <p>
                    We follow Minimum Advertised Pricing (MAP) policies on
                    selected products, services, and items available through
                    our portal whenever applicable.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>Discounts & Promotional Offers</h3>

                  <p>
                    Some of our products are available through different
                    online channels and promotional campaigns.
                  </p>

                  <p>
                    Discounts are offered only as per the terms and conditions
                    of the applicable offer, promotion, coupon, campaign,
                    partner program, or sales channel.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>Delivery & Shipping</h3>

                  <p>
                    Products ordered through our website for delivery within
                    India are shipped through our courier partners where
                    courier services are available.
                  </p>

                  <p>
                    In locations where courier services are unavailable,
                    products may be shipped through India Post or any other
                    suitable postal service.
                  </p>

                  <p>
                    Shipping to locations outside India is generally carried
                    out through the Indian Postal Service or authorized
                    international shipping partners.
                  </p>

                  <p>
                    International Book Post shipments may require books to be
                    sent in open envelopes and may not always be registered.
                  </p>

                  <p>
                    Customers are advised to place orders well in advance if
                    they have a specific delivery deadline.
                  </p>

                  <p>
                    Apart from shipping time, print-on-demand books may require
                    additional production time ranging from 3 days to 2 weeks,
                    depending on production requirements and order quantity.
                  </p>
                </div>

                <div className="mb-5">
                  <h3>Taxes</h3>

                  <p>
                    Applicable taxes, duties, GST, customs charges, and other
                    statutory levies shall be charged as required under
                    applicable laws and regulations.
                  </p>
                </div>

                <div>
                  <h3>Contact Us</h3>

                  <p>
                    If you have any questions regarding pricing, shipping,
                    delivery, taxes, or this policy, please contact us
                    through our website.
                  </p>

                  <p className="mb-0">
                    <strong>www.saraswatam.com</strong>
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      );
    }
