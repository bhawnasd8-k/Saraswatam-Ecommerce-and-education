"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

interface ClientRedirectProps {
  to: string;
}

export default function ClientRedirect({ to }: ClientRedirectProps) {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const search = window.location.search || "";
    const hash = window.location.hash || "";
    const destination = `${to}${search}${hash}`;

    // Instant client-side redirect
    try {
      router.replace(destination);
    } catch {
      window.location.replace(destination);
    }

    // Safety fallback
    const fallbackTimer = setTimeout(() => {
      if (typeof window !== "undefined" && window.location.pathname !== to) {
        window.location.replace(destination);
      }
    }, 600);

    return () => clearTimeout(fallbackTimer);
  }, [router, to]);

  const fallbackHref = to.endsWith("/") ? to : `${to}/`;

  return (
    <>
      <head>
        <meta httpEquiv="refresh" content={`0; url=${fallbackHref}`} />
      </head>
      <div
        style={{
          minHeight: "60vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          textAlign: "center",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <p style={{ color: "#475569", fontSize: "16px", marginBottom: "12px", fontWeight: 500 }}>
          Redirecting to <strong>{to}</strong>...
        </p>
        <a
          href={to}
          style={{
            color: "#f09525",
            fontSize: "14px",
            textDecoration: "underline",
            fontWeight: 500,
          }}
        >
          Click here if you are not redirected automatically
        </a>
      </div>
    </>
  );
}

