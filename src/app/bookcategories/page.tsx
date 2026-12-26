"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function BookCategoriesRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/bookstore#bookcategories");
  }, [router]);

  return (
    <div style={{ minHeight: "50vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ color: "#777", fontSize: "16px" }}>Redirecting to Book Categories...</p>
    </div>
  );
}

