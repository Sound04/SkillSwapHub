import React from "react";
import { useApp } from "../context/AppContext";

const RewardCard = ({ reward, onRedeem }) => {
  const { currentUser } = useApp();

  if (!reward) return null;

  const canAfford = currentUser && (currentUser.coins || 0) >= reward.cost;

  const getBrandTagClass = () => {
    switch (reward.brand?.toLowerCase()) {
      case "amazon":
        return "amazon";
      case "myntra":
        return "myntra";
      case "flipkart":
      default:
        return "flipkart";
    }
  };

  const getBrandIcon = () => {
    switch (reward.brand?.toLowerCase()) {
      case "amazon":
        return (
          <span style={{ fontWeight: 800, color: "#ff9900" }}>a</span>
        );
      case "myntra":
        return (
          <span style={{ fontWeight: 800, color: "#e4216d" }}>M</span>
        );
      case "flipkart":
      default:
        return (
          <span style={{ fontWeight: 800, color: "#2874f0" }}>F</span>
        );
    }
  };

  return (
    <div className="glass-card reward-card animate-fade">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
        <div style={{
          width: "36px",
          height: "36px",
          borderRadius: "8px",
          background: "rgba(255, 255, 255, 0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          fontSize: "1.1rem"
        }}>
          {getBrandIcon()}
        </div>
        <span className={`reward-brand-tag ${getBrandTagClass()}`}>
          {reward.brand}
        </span>
      </div>

      <h3 className="reward-title">{reward.title}</h3>
      <p className="reward-desc">{reward.description}</p>

      <div className="reward-footer">
        <div className="reward-cost">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: "#fbbf24" }}
          >
            <circle cx="12" cy="12" r="8" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
          {reward.cost} Coins
        </div>

        {currentUser ? (
          <button
            onClick={() => onRedeem(reward.id)}
            disabled={!canAfford}
            className={`btn btn-sm ${canAfford ? "btn-primary" : "btn-secondary"}`}
          >
            {canAfford ? "Redeem" : "Locked"}
          </button>
        ) : (
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
            Login to Redeem
          </span>
        )}
      </div>
    </div>
  );
};

export default RewardCard;
