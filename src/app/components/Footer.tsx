"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <>
      <footer className="footer-section footer-bg">
        <div className="container">
          <div className="contact-info-area">

            <div className="contact-info-items wow fadeInUp" data-wow-delay=".2s">
              <div className="icon">
                <i className="icon-icon-5"></i>
              </div>
              <div className="content">
                <p>Call Us 7/24</p>
                <h3>
                  <a href="tel:+917669695222">+91-7669695222</a>
                </h3>
              </div>
            </div>

            <div className="contact-info-items wow fadeInUp" data-wow-delay=".4s">
              <div className="icon">
                <i className="icon-icon-6"></i>
              </div>
              <div className="content">
                <p>Make a Quote</p>
                <h3>
                  <a href="mailto:info@sarswatam.com">info@sarswatam.com</a>
                </h3>
              </div>
            </div>

            <div className="contact-info-items wow fadeInUp" data-wow-delay=".6s">
              <div className="icon">
                <i className="icon-icon-7"></i>
              </div>
              <div className="content">
                <p>Opening Hour</p>
                <h3>24x7</h3>
              </div>
            </div>

            <div className="contact-info-items wow fadeInUp" data-wow-delay=".8s">
              <div className="icon">
                <i className="icon-icon-8"></i>
              </div>
              <div className="content">
                <p>Location</p>
                <h3>Laxmi Vihar, Burari, New Delhi</h3>
              </div>
            </div>

          </div>
        </div>

        <div className="footer-widgets-wrapper pt-1">
          <div className="container">
            <div className="row">

              <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                <div className="single-footer-widget">
                  <div className="widget-head text-center w-50 rounded-circle">
                    <Link href="/">
                      <img src="/img/logo/logo.jpg" alt="logo" style={{ width: "299px" }} className="rounded-4" />
                    </Link>
                  </div>
                  <div className="footer-content">
                    <p>
                      Saraswatam was established in 2018 in the state
                      of Bihar, India, with the objective of
                      systematically addressing the evolving academic
                      needs of readers and students through well-
                      structured E-learning initiatives. Since its
                      inception, the institution has been making
                      significant progress and has been continuously
                      working with excellence in the field of digital
                      education. With the aim of promoting women&apos;s
                      self-reliance and social service, the institution is
                      serving society at minimal profit.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-xl-3 col-lg-4 col-md-6 ps-lg-5 wow fadeInUp" data-wow-delay=".4s">
                <div className="single-footer-widget">
                  <div className="widget-head">
                    <h3>Main Menu</h3>
                  </div>
                  <ul className="list-area">
                    <li><Link href="/gallery">Gallery</Link></li>
                    <li><Link href="/account">Customer&apos;s Review</Link></li>
                    <li><Link href="/track-order">Track Your Order</Link></li>
                    <li><Link href="/auth">Sign Up / Login</Link></li>
                    <li><Link href="/terms-and-conditions">Terms & Condition</Link></li>
                    <li><Link href="/careers">Career</Link></li>
                    <li><Link href="/shop">Discover</Link></li>
                    <li><Link href="/returns-refunds">Return Policy</Link></li>
                  </ul>
                </div>
              </div>

              <div className="col-xl-3 col-lg-4 col-md-6 ps-lg-5 wow fadeInUp" data-wow-delay=".6s">
                <div className="single-footer-widget">
                  <div className="widget-head">
                    <h3>Categories</h3>
                  </div>
                  <ul className="list-area">
                    <li><Link href="/about-us">About Us</Link></li>
                    <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                    <li><Link href="/disclaimer">Disclaimer</Link></li>
                    <li><Link href="/returns-refunds">Return & Refund Policy</Link></li>
                    <li><Link href="/important-links">FAQS</Link></li>
                    <li><Link href="/terms-and-conditions">Policies</Link></li>
                    <li><Link href="/product-disclaimer">Shipping Policy</Link></li>
                  </ul>
                </div>
              </div>

              <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".8s">
                <div className="single-footer-widget">
                  <div className="widget-head">
                    <h3>Subscribe Saraswatam&apos;s Newsletter</h3>
                  </div>

                  <div className="footer-content">
                    <p>Keep Yourself Aligned with Modern Educational Innovations.</p>
                    <form onSubmit={(e) => e.preventDefault()} className="footer-input">
                      <input type="email" placeholder="Enter Email Address" />
                      <button className="newsletter-btn" type="submit">
                        <i className="fa-regular fa-paper-plane"></i>
                      </button>
                    </form>

                    <div className="footer-content pt-5">
                      <p className="d-flex">
                        <a
                          href="https://maps.app.goo.gl/g7qL6Mh2udUbc7pN9"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="me-2 mt-1 flex-shrink-0"
                          title="View on Google Maps"
                        >
                          <img
                            src="/img/google-maps.png"
                            alt="Google Maps"
                            style={{ width: "22px", height: "22px", objectFit: "contain", display: "block" }}
                          />
                        </a>
                        <span>
                          <strong>Registered Address:</strong><br />
                          Bankipur Gorakh, Fatwah, Patna, Bihar – 803201
                        </span>
                      </p>

                      <p className="d-flex mt-3">
                        <a
                          href="https://www.google.com/maps/place/28%C2%B045'40.8%22N+77%C2%B011'36.3%22E/@28.7613274,77.1908517,988m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d28.7613274!4d77.1934266?hl=en&entry=ttu&g_ep=EgoyMDI2MTAyMC4wIKXMDSoASAFQAw%3D%3D"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="me-2 mt-1 flex-shrink-0"
                          title="View on Google Maps"
                        >
                          <img
                            src="/img/google-maps.png"
                            alt="Google Maps"
                            style={{ width: "22px", height: "22px", objectFit: "contain", display: "block" }}
                          />
                        </a>
                        <span>
                          <strong>Contact Address:</strong><br />
                          H.NO – 15 A, Kh. No – 418, Street – 09, Block – C,
                          Laxmi Vihar, P.O – Burari, Delhi – 110084
                        </span>
                      </p>
                    </div>

                    <div className="social-icon d-flex align-items-center gap-2">
                      <a href="#" className="bg-white rounded-circle d-flex align-items-center justify-content-center p-3">
                        <i className="fa-brands fa-facebook text-primary fs-3"></i>
                      </a>
                      <a href="#" className="bg-white rounded-circle d-flex align-items-center justify-content-center p-3">
                        <i className="fa-brands fa-linkedin fs-3" style={{ color: "#0A66C2" }}></i>
                      </a>
                      <a href="#" className="bg-white rounded-circle d-flex align-items-center justify-content-center p-3">
                        <i className="fa-brands fa-youtube fs-3 text-danger"></i>
                      </a>
                      <a href="#" className="bg-white rounded-circle d-flex align-items-center justify-content-center p-3">
                        <i className="fa-brands fa-instagram fs-3" style={{ color: "#E4405F" }}></i>
                      </a>
                      <a href="#" className="bg-white rounded-circle d-flex align-items-center justify-content-center p-3">
                        <i className="fa-brands fa-pinterest fs-3" style={{ color: "#E60023" }}></i>
                      </a>
                      <a href="#" className="bg-white rounded-circle d-flex align-items-center justify-content-center p-3">
                        <i className="fa-brands fa-telegram fs-3" style={{ color: "#24A1DE" }}></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container">
            <div className="footer-wrapper d-flex align-items-center justify-content-between">
              <p className="wow fadeInLeft">
                © All Copyright 2026 by <Link href="/">Saraswatam</Link>
              </p>
              <ul className="brand-logo wow fadeInRight">
                <li><img src="/img/visa-logo.png" alt="Visa" /></li>
                <li><img src="/img/mastercard.png" alt="Mastercard" /></li>
                <li><img src="/img/payoneer.png" alt="Payoneer" /></li>
                <li><img src="/img/PayPal.png" alt="PayPal" /></li>
              </ul>
            </div>
          </div>
        </div>

      </footer>
    </>
  );
}