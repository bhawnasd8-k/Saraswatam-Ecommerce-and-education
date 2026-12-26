import React from "react";
import {
  Link2,
  Landmark,
  BookOpenCheck,
  BookMarked,
  Building2,
  Award,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";
import {
  IMPORTANT_LINKS_DATA,
  ImportantLinkItem,
} from "./importantLinksData";
import "./important-links.css";

interface ImportantLinksSectionProps {
  links?: ImportantLinkItem[];
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function ImportantLinksSection({
  links = IMPORTANT_LINKS_DATA,
  title = "Important Links",
  subtitle = "Quick access to official educational portals, government examination boards, and academic resources.",
  className = "",
}: ImportantLinksSectionProps) {
  // Helper to render relevant educational icons per link
  const renderLinkIcon = (iconName: ImportantLinkItem["iconName"]) => {
    switch (iconName) {
      case "ugc":
        return <Landmark size={24} aria-hidden="true" />;
      case "cbse":
        return <BookOpenCheck size={24} aria-hidden="true" />;
      case "ncert":
        return <BookMarked size={24} aria-hidden="true" />;
      case "moe":
        return <Building2 size={24} aria-hidden="true" />;
      case "nta":
        return <Award size={24} aria-hidden="true" />;
      default:
        return <GraduationCap size={24} aria-hidden="true" />;
    }
  };

  return (
    <section
      className={`important-links-section ${className}`}
      aria-labelledby="important-links-heading"
    >
      <div className="important-links-container">
        {/* Section Header */}
        <div className="important-links-header">
          <div className="important-links-badge">
            <Link2 size={15} className="badge-icon" aria-hidden="true" />
            <span>Official Portals</span>
          </div>

          <h2 id="important-links-heading" className="important-links-title">
            <span className="highlight-important">Important</span>{" "}
            <span className="highlight-links">Links</span>
          </h2>

          {subtitle && (
            <p className="important-links-subtitle">{subtitle}</p>
          )}

          <div className="important-links-divider" aria-hidden="true" />
        </div>

        {/* Horizontal Link Cards */}
        <div className="important-links-grid" role="list">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="important-link-card"
              role="listitem"
              aria-label={`Visit ${link.name} (Opens in new tab)`}
              title={`Open ${link.name} website`}
            >
              <div className="important-link-left">
                <div className="important-link-icon-box">
                  {link.logoUrl ? (
                    <img
                      src={link.logoUrl}
                      alt={`${link.name} Official Logo`}
                      className="important-link-official-logo"
                    />
                  ) : (
                    renderLinkIcon(link.iconName)
                  )}
                </div>

                <div className="important-link-info">
                  <h3 className="important-link-name">{link.name}</h3>
                  {link.subtitle && (
                    <p className="important-link-subtext">{link.subtitle}</p>
                  )}
                </div>
              </div>

              <div className="important-link-action" aria-hidden="true">
                <ArrowUpRight size={20} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
