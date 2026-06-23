import React from "react";
import { Link } from "react-router-dom";

const SkillCard = ({ name, category, count, colorClass }) => {
  // Map category to SVGs
  const renderCategoryIcon = () => {
    switch (category?.toLowerCase()) {
      case "development":
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        );
      case "design":
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
            <path d="M12 6V12L16 14" />
          </svg>
        );
      case "business":
      default:
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          </svg>
        );
    }
  };

  return (
    <Link to={`/explore?search=${encodeURIComponent(name)}`} className="glass-card skill-card animate-fade" style={{ display: "block" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
        <div style={{
          width: "42px",
          height: "42px",
          borderRadius: "10px",
          background: colorClass || "var(--grad-primary)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff"
        }}>
          {renderCategoryIcon()}
        </div>
        <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--text-secondary)" }}>
          {category}
        </span>
      </div>

      <h3 style={{ fontSize: "1.2rem", marginBottom: "0.4rem", color: "var(--text-primary)" }}>{name}</h3>
      <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
        {count || 1} Active {count === 1 ? "Mentor" : "Mentors"}
      </p>
    </Link>
  );
};

export default SkillCard;
