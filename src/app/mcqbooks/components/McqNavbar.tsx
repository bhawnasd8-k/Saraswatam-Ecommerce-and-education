"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function McqNavbar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/mcqbooks", label: "🏠 MCQ Home" },
    { href: "/mcqbooks/categories", label: "📚 Categories" },
    { href: "/mcqbooks/listing", label: "📋 Test Listing" },
    { href: "/mcqbooks/detail", label: "📄 Test Details" },
    { href: "/mcqbooks/instructions", label: "📋 Instructions" },
    { href: "/mcqbooks/exam", label: "⏱️ Live Exam Portal" },
    { href: "/mcqbooks/result", label: "🏆 Result Dashboard" },
    { href: "/mcqbooks/solutions", label: "💡 Solutions & Review" },
    { href: "/mcqbooks/dashboard", label: "👤 Student Dashboard" },
  ];

  return (
    <div className="view-switcher-bar">
      <div className="container">
        <div className="view-switcher-nav py-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`view-switcher-btn text-decoration-none ${
                  isActive ? "active" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
