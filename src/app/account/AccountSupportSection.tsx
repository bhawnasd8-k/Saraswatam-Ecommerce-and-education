"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Headphones,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Copy,
  Check,
  ExternalLink,
  Building,
  CheckCircle2,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";
import "./account.css";

export default function AccountSupportSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("info@sarswatam.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleCopyPhone = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("+917669695222");
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <div className="account-card sectionCard">
      {/* Header Area */}
      <div className="account-header sectionHeader account-header-wrap">
        <div>
          <h2 className="account-title sectionTitle">
            <Headphones size={22} color="#de9443" /> Customer Help &amp; Support
          </h2>
          <p className="account-header-desc">
            Reach our dedicated support team via mobile, email, WhatsApp, or visit our office.
          </p>
        </div>

        <a
          href="https://wa.me/917669697444"
          target="_blank"
          rel="noopener noreferrer"
          className="account-support-wa-btn"
        >
          <MessageCircle size={16} /> WhatsApp Live Chat
        </a>
      </div>

      {/* 3 Main Contact Cards */}
      <div className="account-support-grid-3col">
        {/* Card 1: Mobile & Phone Support */}
        <div className="account-support-card-orange">
          <div>
            <div className="account-support-icon-orange">
              <Phone size={24} />
            </div>

            <div className="account-support-sub-box-header">
              <span className="account-support-badge-orange">
                24x7 Helpline
              </span>
            </div>

            <h3 className="account-support-card-title">
              Mobile &amp; Call Support
            </h3>
            <p className="account-support-card-desc">
              Call our support team anytime for order status, bookstore queries, and account assistance.
            </p>

            {/* Phone Number Display */}
            <div className="account-support-contact-box-orange">
              <div>
                <span className="account-support-label-tiny">
                  PRIMARY PHONE
                </span>
                <a
                  href="tel:+917669695222"
                  className="account-support-phone-link"
                >
                  +91-7669695222
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyPhone}
                className={`account-support-btn-copy-orange ${
                  copiedPhone ? "account-support-btn-copy-orange-copied" : ""
                }`}
              >
                {copiedPhone ? <Check size={14} /> : <Copy size={14} />}
                {copiedPhone ? "Copied" : "Copy"}
              </button>
            </div>

            {/* WhatsApp Secondary */}
            <div className="account-support-contact-box-secondary">
              <div>
                <span className="account-support-label-tiny">
                  WHATSAPP HELPDESK
                </span>
                <span className="account-details-val">
                  +91-7669697444
                </span>
              </div>
              <span className="account-support-badge-active">Active</span>
            </div>
          </div>

          <div className="account-support-cta-row">
            <a
              href="tel:+917669695222"
              className="account-support-cta-call"
            >
              <Phone size={14} /> Call Now
            </a>
            <a
              href="https://wa.me/917669697444"
              target="_blank"
              rel="noopener noreferrer"
              className="account-support-cta-wa"
            >
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>
        </div>

        {/* Card 2: Email Support */}
        <div className="account-support-card-blue">
          <div>
            <div className="account-support-icon-blue">
              <Mail size={24} />
            </div>

            <div className="account-support-sub-box-header">
              <span className="account-support-badge-blue">
                Official Email
              </span>
            </div>

            <h3 className="account-support-card-title">
              Email Support
            </h3>
            <p className="account-support-card-desc">
              Write to us regarding bulk book orders, educational partnerships, or payment verification.
            </p>

            {/* Email Address Display */}
            <div className="account-support-contact-box-blue">
              <div>
                <span className="account-support-label-tiny">
                  SUPPORT EMAIL
                </span>
                <a
                  href="mailto:info@sarswatam.com"
                  className="account-support-email-link"
                >
                  info@sarswatam.com
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`account-support-btn-copy-blue ${
                  copiedEmail ? "account-support-btn-copy-blue-copied" : ""
                }`}
              >
                {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                {copiedEmail ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="account-support-contact-box-reply-time">
              <Clock size={15} color="#0284c7" />
              <span>Typical reply time: <strong>Within 2 Hours</strong></span>
            </div>
          </div>

          <a
            href="mailto:info@sarswatam.com"
            className="account-support-cta-email"
          >
            <Mail size={14} /> Send Email
          </a>
        </div>

        {/* Card 3: Physical Address */}
        <div className="account-support-card-purple">
          <div>
            <div className="account-support-icon-purple">
              <MapPin size={24} />
            </div>

            <div className="account-support-sub-box-header">
              <span className="account-support-badge-purple">
                Physical Locations
              </span>
            </div>

            <h3 className="account-support-card-title">
              Office &amp; Address
            </h3>

            {/* Address 1: Contact Address (Delhi) */}
            <div className="account-support-contact-box-purple">
              <div className="account-address-title-group">
                <img
                  src="/img/google-maps.png"
                  alt="Maps"
                  className="account-address-icon-sm"
                />
                <span className="account-support-office-badge">
                  CONTACT / CORRESPONDENCE OFFICE
                </span>
              </div>
              <p className="account-support-office-text">
                H.NO – 15 A, Kh. No – 418, Street – 09, Block – C, Laxmi Vihar, P.O – Burari, Delhi – 110084
              </p>
            </div>

            {/* Address 2: Registered Address (Bihar) */}
            <div className="account-support-contact-box-purple-last">
              <div className="account-address-title-group">
                <img
                  src="/img/google-maps.png"
                  alt="Maps"
                  className="account-address-icon-sm"
                />
                <span className="account-support-office-badge">
                  REGISTERED HEAD OFFICE
                </span>
              </div>
              <p className="account-support-office-text">
                Bankipur Gorakh, Fatwah, Patna, Bihar – 803201
              </p>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Laxmi+Vihar+Burari+Delhi+110084"
            target="_blank"
            rel="noopener noreferrer"
            className="account-support-cta-maps"
          >
            <MapPin size={14} /> Open in Google Maps
          </a>
        </div>
      </div>

      {/* Support Assurance Banner */}
      <div className="account-support-protection-banner">
        <div className="account-support-protection-left">
          <div className="account-support-protection-icon">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h4 className="account-support-protection-title">
              Official Saraswatam Customer Protection
            </h4>
            <p className="account-support-protection-desc">
              Orders are dispatched with verified tracking. Instant replacement guaranteed for damaged transit books.
            </p>
          </div>
        </div>

        <Link
          href="/track-order"
          className="account-support-protection-link"
        >
          Track My Order &rarr;
        </Link>
      </div>
    </div>
  );
}
