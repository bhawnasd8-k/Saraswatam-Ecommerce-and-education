import React from "react";
import { Metadata } from "next";
import StudentIdCard from "@/app/components/students/StudentIdCard";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Student Profile ID Card | Saraswatam",
  description: "Official Saraswatam Student Profile ID Card preview and print layout.",
};

export default function StudentIdCardPage() {
  return (
    <div style={{ backgroundColor: "#FAF7F2", minHeight: "100vh", padding: "40px 16px" }}>
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <div style={{ marginBottom: "20px" }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "#DE9443",
              fontWeight: 700,
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>

        <StudentIdCard />
      </div>
    </div>
  );
}

