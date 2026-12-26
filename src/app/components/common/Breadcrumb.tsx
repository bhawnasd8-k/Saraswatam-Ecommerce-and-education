"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  title: string;
  subtitle?: string;
  items?: BreadcrumbItem[];
  enableSchema?: boolean;
  className?: string;
  noContainer?: boolean;
}

export default function Breadcrumb({
  title,
  subtitle,
  items,
  enableSchema = true,
  className = "",
  noContainer = false,
}: BreadcrumbProps) {
  // Compute breadcrumb trail
  const breadcrumbItems: BreadcrumbItem[] =
    items && items.length > 0
      ? items
      : [{ label: subtitle || title }];

  // Construct JSON-LD Schema.org BreadcrumbList
  const schemaData = enableSchema
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.sarswatam.com/",
          },
          ...breadcrumbItems.map((item, index) => {
            const position = index + 2;
            const isLast = index === breadcrumbItems.length - 1;
            const fullUrl = item.href
              ? item.href.startsWith("http")
                ? item.href
                : `https://www.sarswatam.com${item.href}`
              : undefined;

            return {
              "@type": "ListItem",
              position,
              name: item.label,
              ...(fullUrl && !isLast ? { item: fullUrl } : {}),
            };
          }),
        ],
      }
    : null;

  return (
    <>
      {schemaData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      )}

      <div className={`site-breadcrumb-wrapper ${className}`.trim()}>
        <div className={noContainer ? "site-breadcrumb-inner" : "container site-breadcrumb-inner"}>
          <nav className="site-breadcrumb-nav" aria-label="Breadcrumb">
            <ol className="breadcrumb-list site-breadcrumb-list">
              <li>
                <Link href="/" className="breadcrumb-link-theme site-breadcrumb-link">
                  Home
                </Link>
              </li>

              {breadcrumbItems.map((item, index) => {
                const isLast = index === breadcrumbItems.length - 1;

                return (
                  <React.Fragment key={index}>
                    <li className="breadcrumb-separator site-breadcrumb-separator" aria-hidden="true">
                      <ChevronRight size={14} />
                    </li>
                    <li
                      className={isLast ? "breadcrumb-active-bold site-breadcrumb-active" : undefined}
                      aria-current={isLast ? "page" : undefined}
                    >
                      {item.href && !isLast ? (
                        <Link href={item.href} className="breadcrumb-link-theme site-breadcrumb-link">
                          {item.label}
                        </Link>
                      ) : (
                        <span>{item.label}</span>
                      )}
                    </li>
                  </React.Fragment>
                );
              })}
            </ol>
          </nav>
        </div>
      </div>
    </>
  );
}
