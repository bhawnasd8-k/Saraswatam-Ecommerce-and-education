"use client";

import React from "react";
import { FileQuestion } from "lucide-react";

interface EmptyStateProps {
  query: string;
}

export default function EmptyState({ query }: EmptyStateProps) {
  return (
    <div className="empty-search-state">
      <div className="empty-icon-circle">
        <FileQuestion size={36} />
      </div>
      <h3 className="empty-title">No PDFs found</h3>
      <p className="empty-desc">
        No PDF books found matching &quot;{query}&quot;. Please check the spelling or try
        searching with a different name across Geeta, Ved, Ramayan, Upanishads, or
        Vedic books.
      </p>
    </div>
  );
}
