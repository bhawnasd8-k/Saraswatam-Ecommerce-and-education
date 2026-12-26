"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, usePathname } from "next/navigation";
import {
  Home,
  Package,
  Heart,
  MapPin,
  FileCheck,
  Download,
  Bell,
  Headphones,
  LogOut,
  ChevronRight,
  ChevronDown,
  BookOpen,
  Laptop,
  ArrowRight,
  Truck,
  ShoppingCart,
  UserCheck,
  UserX,
  Sparkles,
  Tag,
  Award,
  History,
  User,
} from "lucide-react";
import "./account.css";
import AddressBookSection from "./AddressBookSection";
import McqTestSeriesSection from "./McqTestSeriesSection";
import AccountDownloadsSection from "./AccountDownloadsSection";
import MyOffersSection from "./MyOffersSection";
import MyRedeemPointsSection from "./MyRedeemPointsSection";
import PurchaseHistorySection from "./PurchaseHistorySection";
import AccountSupportSection from "./AccountSupportSection";
import UserDetailsSection from "./UserDetailsSection";
import MyOrdersClient from "@/app/my-orders/MyOrdersClient";
import WishlistPageClient from "@/app/wishlist/WishlistPageClient";
import TrackOrderClient from "@/app/track-order/TrackOrderClient";
import MyLibraryClient from "@/app/my-library/MyLibraryClient";
import {
  LOGGED_IN_USER,
  getUserPurchasedMCQTests,
  getUserPurchasedDownloads,
  getStoredAddresses,
} from "./accountService";

export interface AccountClientProps {
  initialTab?: string;
}

const SIDEBAR_MENUS = [
  { id: "dashboard", label: "Dashboard", icon: Home, href: "/account" },
  { id: "profile", label: "User Details", icon: User, href: "/account?tab=profile" },
  { id: "orders", label: "My Orders", icon: Package, href: "/account/purchase-history" },
  { id: "library", label: "My Library", icon: BookOpen, href: "/account/library" },
  { id: "purchase-history", label: "Purchase History", icon: History, href: "/account?tab=purchase-history" },
  { id: "offers", label: "My Offers", icon: Tag, href: "/account?tab=offers" },
  { id: "redeem-points", label: "My Redeem Points", icon: Award, href: "/account?tab=redeem-points" },
  { id: "track-order", label: "Track Order", icon: Truck, href: "/track-order" },
  { id: "address-book", label: "Address Book", icon: MapPin, href: "/account?tab=address-book" },
  { id: "mcq-tests", label: "MCQ Test Series", icon: FileCheck, href: "/account?tab=mcq-tests" },
  { id: "downloads", label: "DIGITAL BOOK", icon: Download, href: "/account?tab=downloads" },
  { id: "notifications", label: "Notifications", icon: Bell, href: "/account?tab=notifications" },
  { id: "support", label: "Support", icon: Headphones, href: "/account?tab=support" },
];

const RECENT_ACTIVITIES = [
  {
    id: "act1",
    message: "You added Ramayana Sandarbhika to your wishlist",
    date: "12 Apr 2025",
    link: "/wishlist",
    variant: "Rose",
  },
  {
    id: "act2",
    message: "Your order #SW12345677 has been shipped",
    date: "10 Apr 2025",
    link: "/account/purchase-history",
    variant: "Orange",
  },
  {
    id: "act3",
    message: "You accessed Sanskrit Vyakaran DIGITAL BOOK",
    date: "08 Apr 2025",
    link: "/account?tab=downloads",
    variant: "Blue",
  },
  {
    id: "act4",
    message: "Your account address book was updated",
    date: "05 Apr 2025",
    link: "/account?tab=address-book",
    variant: "Purple",
  },
];

function AccountContent({ initialTab = "dashboard" }: AccountClientProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tabFromQuery = searchParams.get("tab");

  // Determine active tab dynamically based on current route path or query param
  let activeTab = initialTab || "dashboard";
  if (pathname === "/my-orders" || pathname === "/my-orders/") {
    activeTab = "orders";
  } else if (
    pathname === "/my-library" ||
    pathname === "/my-library/" ||
    pathname === "/account/library" ||
    pathname === "/account/library/"
  ) {
    activeTab = "library";
  } else if (pathname === "/wishlist" || pathname === "/wishlist/") {
    activeTab = "wishlist";
  } else if (pathname === "/track-order" || pathname === "/track-order/") {
    activeTab = "track-order";
  } else if (pathname === "/account/downloads" || pathname === "/account/downloads/") {
    activeTab = "downloads";
  } else if (pathname === "/account/mcq-tests" || pathname === "/account/mcq-tests/") {
    activeTab = "mcq-tests";
  } else if (pathname === "/account/address-book" || pathname === "/account/address-book/") {
    activeTab = "address-book";
  } else if (pathname === "/account/offers" || pathname === "/account/offers/") {
    activeTab = "offers";
  } else if (pathname === "/account/redeem-points" || pathname === "/account/redeem-points/") {
    activeTab = "redeem-points";
  } else if (pathname === "/account/purchase-history" || pathname === "/account/purchase-history/") {
    activeTab = "purchase-history";
  } else if (
    pathname === "/account/profile" ||
    pathname === "/account/profile/" ||
    pathname === "/account/user-details" ||
    pathname === "/account/user-details/" ||
    pathname === "/user-details" ||
    pathname === "/user-details/" ||
    pathname === "/profile" ||
    pathname === "/profile/"
  ) {
    activeTab = "profile";
  } else if (pathname === "/account/support" || pathname === "/account/support/") {
    activeTab = "support";
  } else if (tabFromQuery) {
    activeTab = tabFromQuery;
  }

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // User Session Simulation State (Default: Bhawna Sharma with orders)
  const [activeUserId, setActiveUserId] = useState<string>(LOGGED_IN_USER.id);

  // Derived user statistics
  const currentUserName = activeUserId === LOGGED_IN_USER.id ? LOGGED_IN_USER.name : "New Learner";
  const currentUserInitials = activeUserId === LOGGED_IN_USER.id ? LOGGED_IN_USER.avatarInitials : "NL";

  const userAddresses = getStoredAddresses(activeUserId);
  const userMcqTests = getUserPurchasedMCQTests(activeUserId);
  const userDownloads = getUserPurchasedDownloads(activeUserId);

  const handleLogout = () => {
    setShowLogoutModal(false);
    alert("You have been logged out successfully.");
    window.location.href = "/";
  };

  return (
    <div className="account-page-wrapper pageWrapper">
      {/* Premium Breadcrumb Header */}
      <div className="account-breadcrumb-section breadcrumbSection">
        <div className="account-breadcrumb-container breadcrumbContainer">
          <div className="account-breadcrumb-header-content breadcrumbHeaderContent">
            <div className="account-breadcrumb-title-group breadcrumbTitleGroup">
              <h1 className="account-breadcrumb-page-title breadcrumbPageTitle">
                {SIDEBAR_MENUS.find((m) => m.id === activeTab)?.label || "Dashboard"}
              </h1>
            </div>
            <nav className="account-breadcrumb-nav breadcrumbNav" aria-label="Breadcrumb">
              <Link href="/" className="account-breadcrumb-home-link breadcrumbHomeLink">
                <Home size={14} />
                <span>Home</span>
              </Link>
              <ChevronRight size={14} className="account-breadcrumb-separator-icon breadcrumbSeparatorIcon" />
              {activeTab === "dashboard" ? (
                <span className="account-breadcrumb-active-pill breadcrumbActivePill">My Account</span>
              ) : (
                <>
                  <Link href="/account" className="account-breadcrumb-link-item breadcrumbLinkItem">
                    My Account
                  </Link>
                  <ChevronRight size={14} className="account-breadcrumb-separator-icon breadcrumbSeparatorIcon" />
                  <span className="account-breadcrumb-active-pill breadcrumbActivePill">
                    {SIDEBAR_MENUS.find((m) => m.id === activeTab)?.label || activeTab}
                  </span>
                </>
              )}
            </nav>
          </div>
        </div>
      </div>

      <div className="account-container container">
        <div className="account-dashboard-card dashboardCard">
          {/* Mobile Menu Toggle */}
          <button
            className="account-mobile-menu-toggle mobileMenuToggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="account-mobile-menu-label">
              <Home size={18} color="#de9443" className="account-mobile-menu-icon" />
              <span className="account-mobile-menu-text">
                Menu ({SIDEBAR_MENUS.find((m) => m.id === activeTab)?.label || "Dashboard"})
              </span>
            </span>
            <ChevronDown
              size={18}
              className={`account-mobile-menu-chevron ${
                mobileMenuOpen ? "account-mobile-menu-chevron-open" : ""
              }`}
            />
          </button>

          {/* Mobile Dropdown Navigation */}
          {mobileMenuOpen && (
            <div className="account-mobile-dropdown mobileDropdown">
              {SIDEBAR_MENUS.map((item) => {
                const IconComponent = item.icon;
                const isSelected = activeTab === item.id;

                return (
                  <Link
                    key={item.id}
                    href={item.href || "/account"}
                    className={`account-nav-item navItem ${isSelected ? "account-nav-item-active navItemActive" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <IconComponent size={18} className="account-nav-icon navIcon" />
                    {item.label}
                  </Link>
                );
              })}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setShowLogoutModal(true);
                }}
                className="account-nav-item navItem account-logout-btn logoutBtn"
              >
                <LogOut size={18} className="account-nav-icon navIcon" /> Logout
              </button>
            </div>
          )}

          {/* Dashboard 2-Column Responsive Layout */}
          <div className="account-grid grid">
            {/* Left Sidebar Navigation */}
            <div className="account-sidebar sidebar">
              <span className="account-sidebar-header sidebarHeader">Account Menu</span>
              {SIDEBAR_MENUS.map((item) => {
                const IconComponent = item.icon;
                const isSelected = activeTab === item.id;

                return (
                  <Link
                    key={item.id}
                    href={item.href || "/account"}
                    className={`account-nav-item navItem ${isSelected ? "account-nav-item-active navItemActive" : ""}`}
                  >
                    <IconComponent size={18} className="account-nav-icon navIcon" />
                    {item.label}
                  </Link>
                );
              })}

              <button
                onClick={() => setShowLogoutModal(true)}
                className="account-nav-item navItem account-logout-btn logoutBtn"
              >
                <LogOut size={18} className="account-nav-icon navIcon" /> Logout
              </button>
            </div>

            {/* Right Main Content Area with Smooth Fade Transition */}
            <div className="account-content contentArea" key={activeTab}>
              {/* 1. DASHBOARD OVERVIEW TAB */}
              {activeTab === "dashboard" && (
                <>
                  {/* Welcome Section */}
                  <div className="account-welcome-section welcomeSection">
                    <div className="account-welcome-text-group welcomeTextGroup">
                      <div className="account-welcome-badge-row">
                        <span className="account-welcome-label welcomeLabel">MY ACCOUNT DASHBOARD</span>
                      </div>

                      <h1 className="account-welcome-heading welcomeHeading">
                        Welcome Back, <br />
                        {currentUserName} 👋
                      </h1>
                      <p className="account-welcome-sub welcomeSub">
                        Manage your orders, saved addresses, tests and DIGITAL BOOK from one place.
                      </p>
                    </div>

                    <Link
                      href="/account?tab=profile"
                      className="account-user-avatar-circle userAvatarCircle"
                      title="View & Edit User Details"
                    >
                      {currentUserInitials}
                    </Link>
                  </div>

                  {/* 4 Summary Statistics Cards */}
                  <div className="account-stats-grid statsGrid">
                    <Link href="/account/purchase-history" className="account-stat-card statCard statCardOrange">
                      <div className="statTopRow">
                        <span className="statNumber">
                          {activeUserId === LOGGED_IN_USER.id ? 12 : 0}
                        </span>
                        <div className="statIconBadge">
                          <Package size={22} />
                        </div>
                      </div>
                      <span className="statLabel">Total Orders</span>
                    </Link>

                    <Link
                      href="/account?tab=address-book"
                      className="account-stat-card statCard statCardBlue"
                    >
                      <div className="statTopRow">
                        <span className="statNumber">{userAddresses.length}</span>
                        <div className="statIconBadge">
                          <MapPin size={22} />
                        </div>
                      </div>
                      <span className="statLabel">Saved Addresses</span>
                    </Link>

                    <Link
                      href="/account?tab=mcq-tests"
                      className="account-stat-card statCard statCardPurple"
                    >
                      <div className="statTopRow">
                        <span className="statNumber">{userMcqTests.length}</span>
                        <div className="statIconBadge">
                          <FileCheck size={22} />
                        </div>
                      </div>
                      <span className="statLabel">Purchased MCQ Tests</span>
                    </Link>

                    <Link
                      href="/account?tab=downloads"
                      className="account-stat-card statCard statCardGreen"
                    >
                      <div className="statTopRow">
                        <span className="statNumber">{userDownloads.length}</span>
                        <div className="statIconBadge">
                          <Download size={22} />
                        </div>
                      </div>
                      <span className="statLabel">Purchased DIGITAL BOOK</span>
                    </Link>
                  </div>

                  {/* Recent Activities */}
                  <div className="account-card sectionCard">
                    <div className="account-header sectionHeader">
                      <h2 className="account-title sectionTitle">Recent Activities</h2>
                    </div>

                    <div className="activityList">
                      {RECENT_ACTIVITIES.map((act) => (
                        <Link
                          key={act.id}
                          href={act.link}
                          className={`activityItem activityItem${act.variant}`}
                        >
                          <div className="activityLeft">
                            <div className="activityDot" />
                            <span className="activityText">{act.message}</span>
                          </div>
                          <span className="activityDate">{act.date}</span>
                        </Link>
                      ))}
                    </div>

                    <div>
                      <Link href="/account/purchase-history" className="account-button-outline btnViewAll">
                        View All Orders <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>

                  {/* Quick Access Shortcuts */}
                  <div className="account-card sectionCard">
                    <div className="account-header sectionHeader">
                      <h2 className="account-title sectionTitle">Quick Access</h2>
                    </div>

                    <div className="quickGrid">
                      <Link href="/account/purchase-history" className="quickCard quickCardOrders">
                        <div className="quickHeader">
                          <Package size={22} className="quickIcon" />
                          <ChevronRight size={16} color="#ea580c" />
                        </div>
                        <h3 className="quickTitle">My Orders</h3>
                        <p className="quickDesc">View purchase history &amp; invoices</p>
                      </Link>

                      <Link
                        href="/account?tab=address-book"
                        className="quickCard quickCardTrack"
                      >
                        <div className="quickHeader">
                          <MapPin size={22} className="quickIcon" />
                          <ChevronRight size={16} color="#0d9488" />
                        </div>
                        <h3 className="quickTitle">Address Book</h3>
                        <p className="quickDesc">Manage delivery &amp; billing locations</p>
                      </Link>

                      <Link
                        href="/account?tab=mcq-tests"
                        className="quickCard quickCardWishlist"
                      >
                        <div className="quickHeader">
                          <FileCheck size={22} className="quickIcon" />
                          <ChevronRight size={16} color="#e11d48" />
                        </div>
                        <h3 className="quickTitle">MCQ Test Series</h3>
                        <p className="quickDesc">Access your online practice exams</p>
                      </Link>

                      <Link
                        href="/account?tab=downloads"
                        className="quickCard quickCardCart"
                      >
                        <div className="quickHeader">
                          <Download size={22} className="quickIcon" />
                          <ChevronRight size={16} color="#16a34a" />
                        </div>
                        <h3 className="quickTitle">DIGITAL BOOK</h3>
                        <p className="quickDesc">Access your purchased DIGITAL BOOK PDFs &amp; e-books</p>
                      </Link>
                    </div>
                  </div>
                </>
              )}

              {/* USER DETAILS / PROFILE TAB */}
              {(activeTab === "profile" || activeTab === "user-details") && (
                <UserDetailsSection />
              )}

              {/* 2. MY ORDERS TAB */}
              {activeTab === "orders" && (
                <MyOrdersClient embedded={true} />
              )}

              {/* MY LIBRARY TAB */}
              {activeTab === "library" && (
                <MyLibraryClient embedded={true} />
              )}

              {/* 3. PURCHASE HISTORY TAB */}
              {activeTab === "purchase-history" && (
                <PurchaseHistorySection />
              )}

              {/* 4. MY OFFERS TAB */}
              {activeTab === "offers" && (
                <MyOffersSection />
              )}

              {/* 5. MY REDEEM POINTS TAB */}
              {activeTab === "redeem-points" && (
                <MyRedeemPointsSection />
              )}

              {/* 6. MY WISHLIST TAB */}
              {activeTab === "wishlist" && (
                <WishlistPageClient embedded={true} />
              )}

              {/* 4. TRACK ORDER TAB */}
              {activeTab === "track-order" && (
                <TrackOrderClient embedded={true} />
              )}

              {/* 4. ADDRESS BOOK TAB */}
              {activeTab === "address-book" && (
                <AddressBookSection userId={activeUserId} />
              )}

              {/* 5. MCQ TEST SERIES TAB */}
              {activeTab === "mcq-tests" && (
                <McqTestSeriesSection userId={activeUserId} />
              )}

              {/* 6. DOWNLOADS TAB */}
              {activeTab === "downloads" && (
                <AccountDownloadsSection userId={activeUserId} />
              )}

              {/* 7. NOTIFICATIONS TAB */}
              {activeTab === "notifications" && (
                <div className="account-card sectionCard">
                  <div className="account-header sectionHeader">
                    <h2 className="account-title sectionTitle">
                      <Bell size={22} color="#de9443" /> Account Notifications
                    </h2>
                  </div>
                  <div className="account-notifications-list">
                    <div className="activityItem activityItemOrange">
                      <div className="activityLeft">
                        <div className="activityDot" />
                        <span className="activityText">
                          Your order #SW12345677 has been shipped via BlueDart Express (Tracking ID: BD987123)
                        </span>
                      </div>
                      <span className="activityDate">10 Apr 2025</span>
                    </div>

                    <div className="activityItem activityItemBlue">
                      <div className="activityLeft">
                        <div className="activityDot" />
                        <span className="activityText">
                          New PDF study material unlocked: Sanskrit Vyakaran Praveshika E-Book is ready as DIGITAL BOOK.
                        </span>
                      </div>
                      <span className="activityDate">08 Apr 2025</span>
                    </div>

                    <div className="activityItem activityItemPurple">
                      <div className="activityLeft">
                        <div className="activityDot" />
                        <span className="activityText">
                          Welcome to Saraswatam Educational Portal! Your account registration is verified.
                        </span>
                      </div>
                      <span className="activityDate">05 Apr 2025</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 8. SUPPORT TAB */}
              {activeTab === "support" && (
                <AccountSupportSection />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="modalOverlay" onClick={() => setShowLogoutModal(false)}>
          <div className="modalCard" onClick={(e) => e.stopPropagation()}>
            <div className="modalIconCircle">
              <LogOut size={28} />
            </div>
            <h3 className="modalTitle">Confirm Logout</h3>
            <p className="modalDesc">
              Are you sure you want to log out of your Saraswatam account?
            </p>
            <div className="modalActions">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="btnCancelModal"
              >
                Cancel
              </button>
              <button onClick={handleLogout} className="btnLogoutConfirm">
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AccountClient(props: AccountClientProps) {
  return (
    <Suspense fallback={<div className="account-loading-fallback">Loading Account Dashboard...</div>}>
      <AccountContent {...props} />
    </Suspense>
  );
}
