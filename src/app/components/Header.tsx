"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LoginModal from "@/app/components/auth/LoginModal";
import RegisterModal from "@/app/components/auth/RegisterModal";
import ForgotPasswordModal from "@/app/components/auth/ForgotPasswordModal";

export default function Header() {
  const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const pathname = usePathname();

  const handleOpenOffcanvas = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (typeof window !== "undefined") {
      sessionStorage.setItem("mobile_drawer_open", "true");
    }
    setIsOffcanvasOpen(true);
  };

  const handleCloseOffcanvas = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (typeof window !== "undefined") {
      sessionStorage.setItem("mobile_drawer_open", "false");
    }
    setIsOffcanvasOpen(false);
  };

  useEffect(() => {
    setIsOffcanvasOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isStandalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        (window.navigator as any).standalone === true;
      if (isStandalone) {
        setIsInstalled(true);
      }

      const handleBeforeInstall = (e: Event) => {
        e.preventDefault();
        setDeferredPrompt(e);
      };

      const handleAppInstalled = () => {
        setIsInstalled(true);
        setDeferredPrompt(null);
      };

      window.addEventListener("beforeinstallprompt", handleBeforeInstall);
      window.addEventListener("appinstalled", handleAppInstalled);

      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/sw.js").catch(() => { });
      }

      return () => {
        window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
        window.removeEventListener("appinstalled", handleAppInstalled);
      };
    }
  }, []);

  const handleDownloadNow = async (e: React.MouseEvent) => {
    e.preventDefault();

    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === "accepted") {
          setIsInstalled(true);
          setDeferredPrompt(null);
        }
      } catch (err) {
        console.error("Install prompt error:", err);
      }
    }
  };
  return (
    <>
      {/* Offcanvas Mobile Navigation Drawer */}
      <div className="fix-area">
        <div className={`offcanvas__info ${isOffcanvasOpen ? "info-open" : ""}`}>
          <div className="offcanvas__wrapper">
            <div className="offcanvas__content">
              <div className="offcanvas__top mb-4 d-flex justify-content-between align-items-center">
                <div className="offcanvas__logo">
                  <Link href="/" onClick={handleCloseOffcanvas}>
                    <img
                      src="/img/logo/logo.jpg"
                      alt="logo"
                      className="img-fluid"
                      style={{ width: "95px" }}
                    />
                  </Link>
                </div>

                <div className="offcanvas__close">
                  <button type="button" onClick={handleCloseOffcanvas} aria-label="Close menu">
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>

              <div className="mobile-menu fix mb-3"></div>

              <div className="offcanvas__contact">


                <ul>
                  <li><Link href="/" onClick={handleCloseOffcanvas}>Home</Link></li>
                  <li><Link href="/bookstore" onClick={handleCloseOffcanvas}>Book Store</Link></li>

                  <li><Link href="/mcqbooks" onClick={handleCloseOffcanvas}>MCQ Test Book</Link></li>
                  <li><Link href="/downloads" onClick={handleCloseOffcanvas}>Digital Book</Link></li>
                  <li><Link href="/teachers-near-you" onClick={handleCloseOffcanvas}>Teachers Near You</Link></li>
                  <li><Link href="/buy-book-learn-free" onClick={handleCloseOffcanvas}>Buy Book &amp; Learn Free</Link></li>
                  <li><Link href="/ebooks" onClick={handleCloseOffcanvas}>E-Book</Link></li>
                  <li><Link href="/shop" onClick={handleCloseOffcanvas}>Products</Link></li>
                  <li><Link href="/blog" onClick={handleCloseOffcanvas}>Blog</Link></li>
                  <li><Link href="/important-links" onClick={handleCloseOffcanvas}>Important Links</Link></li>
                  <li><Link href="/gallery" onClick={handleCloseOffcanvas}>Gallery</Link></li>

                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`offcanvas__overlay ${isOffcanvasOpen ? "overlay-open" : ""}`}
        onClick={handleCloseOffcanvas}
      ></div>

      {/* Top Header */}
      <div className="header-top-1">
        <div className="container">
          <div className="header-top-wrapper">
            <ul className=" contact-list fs-3 center">
              <li>
                <a href="#">GET 10% EXTRA DISCOUNT ON YOUR FIRST ORDER : EXTRA10</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="header-1">
        <div className="mega-menu-wrapper">
          <div className="header-main">
            <div className="container">
              <div className="row align-items-center">
                {/* Left Side - Logo */}
                <div className="col-xl-3 col-lg-3 col-md-3 col-sm-4 col-4 order-1">
                  <div className="header-left">
                    {/* Logo */}
                    <div className="logo">
                      <Link href="/" className="header-logo">
                        <img
                          src="/img/logo/logo.jpg"
                          alt="logo"
                          className="img-fluid"
                        />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Search Bar - Order 3 on mobile (<768px), Order 2 on tablet & desktop (>=768px) */}
                <div className="col-xl-5 col-lg-4 col-md-4 col-12 order-3 order-md-2">
                  <div className="header-right header_search">
                    {/* Category */}
                    <div className="category-oneadjust d-block gap-3 d-flex align-items-center">
                      {/* Search */}
                      <form className="search-toggle-box" onSubmit={(e) => e.preventDefault()}>
                        <div className="input-area">
                          <input
                            type="text"
                            placeholder="Search..."
                          />
                          <button
                            type="submit"
                            className="cmn-btn"
                          >
                            <i className="far fa-search"></i>
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>

                {/* Icons - Order 2 on mobile (<768px), Order 3 on tablet & desktop (>=768px) */}
                <div className="col-xl-4 col-lg-5 col-md-5 col-sm-8 col-8 order-2 order-md-3">
                  <div className="header-right">
                    {/* Wishlist Cart */}
                    <div className="menu-cart">
                      {/* DIGITAL BOOK Button */}
                      <button
                        type="button"
                        className="saraswatam-download-btn"
                        onClick={handleDownloadNow}
                        title="DIGITAL BOOK"
                        aria-label="DIGITAL BOOK"
                      >
                        <span className="btn-icon-area">
                          <img
                            src="/img/logo/yantra-emblem.png"
                            alt="Saraswatam"
                            className="btn-icon-img"
                          />
                        </span>
                        <span className="btn-text">
                          <span className="btn-text-full">Download Now</span>
                          <span className="btn-text-short">Download</span>
                        </span>
                      </button>

                      {/* Account */}
                      <Link
                        href="#"
                        className="cart-icon wow fadeInUp"
                        data-bs-toggle="modal"
                        data-bs-target="#loginModal"
                        onClick={(e) => e.preventDefault()}
                      >
                        <i className="fa-light fa-user"></i>
                      </Link>
                      {/* wishlist */}
                      <Link
                        href="/wishlist"
                        className="cart-icon"
                      >
                        <i className="fa-regular fa-heart"></i>
                      </Link>

                      {/* /cart */}
                      <Link
                        href="/cart"
                        className="cart-icon"
                      >
                        <i className="fa-regular fa-cart-shopping"></i>
                      </Link>

                      {/* Hamburger (Mobile/Tablet Only) */}
                      <div className="header-humbager">
                        <button
                          type="button"
                          className="sidebar__toggle border-0 bg-transparent"
                          onClick={handleOpenOffcanvas}
                        >
                          <div className="bar-icon-2">
                            <img
                              src="/img/icon/icon-13.svg"
                              alt="menu"
                            />
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="header-bottom-menu">
            <div className="container">
              <nav className="bottom-nav">
                <ul>
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/bookstore">Book Store</Link></li>
                  {/* <li><Link href="/account/library">My Library</Link></li> */}
                  <li><Link href="/mcqbooks">MCQ Test Book</Link></li>
                  <li><Link href="/downloads">Digital Book</Link></li>
                  <li><Link href="/teachers-near-you">Teachers Near You</Link></li>
                  <li><Link href="/buy-book-learn-free">Buy Book &amp; Learn Free</Link></li>
                  <li><Link href="/ebooks">E-Book</Link></li>
                  <li><Link href="/shop">Products</Link></li>
                  <li><Link href="/blog">Blog</Link></li>
                  <li><Link href="/important-links">Important Links</Link></li>
                  <li><Link href="/gallery">Gallery</Link></li>
                  {/* <li><Link href="/">More</Link></li> */}
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* Login Modal */}
      <LoginModal />

      {/* Registration Modal */}
      <RegisterModal />

      {/* Forgot Password Modal */}
      <ForgotPasswordModal />
    </>
  );
}