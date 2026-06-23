import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import RewardCard from "../components/RewardCard";

const Rewards = () => {
  const { currentUser, mockRewards, redeemedRewards, redeemReward } = useApp();
  const [toast, setToast] = useState("");
  const [successRedeem, setSuccessRedeem] = useState(null);

  if (!currentUser) {
    return (
      <div className="container" style={{ marginTop: "4rem", textAlign: "center" }}>
        <div className="glass-card animate-fade" style={{ maxWidth: "500px", margin: "0 auto" }}>
          <h2>Access Denied</h2>
          <p style={{ color: "var(--text-secondary)", margin: "1rem 0 2rem" }}>
            Please log in or create an account to view and redeem rewards.
          </p>
          <Link to="/login" className="btn btn-primary">
            Log In
          </Link>
        </div>
      </div>
    );
  }

  // Get rewards redeemed by the current user
  const userRedeemed = redeemedRewards.filter((r) => r.userId === currentUser.id);

  const handleRedeemClick = (rewardId) => {
    const res = redeemReward(rewardId);
    if (res.success) {
      setSuccessRedeem(res.redeemed);
      showToast(`Successfully redeemed! Code generated.`);
      // Hide modal after some time
      setTimeout(() => {
        setSuccessRedeem(null);
      }, 8000);
    } else {
      showToast(res.message);
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast("");
    }, 3000);
  };

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    showToast("Voucher code copied to clipboard!");
  };

  return (
    <div className="container animate-fade">
      {/* Toast Alert */}
      {toast && <div className="toast-msg">{toast}</div>}

      {/* Hero Header */}
      <div className="section" style={{ paddingBottom: "2rem" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Rewards Marketplace</h2>
        <p style={{ color: "var(--text-secondary)" }}>
          Exchange your earned coins for shopping gift cards and coupons. Learn more, teach more, earn more!
        </p>
      </div>

      {/* Coin Balance Banner */}
      <div className="glass-card rewards-header-card animate-fade">
        <div className="rewards-coin-balance">
          <span style={{ fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--text-secondary)", fontWeight: 600 }}>
            Your Balance
          </span>
          <h3>
            <svg
              width="28"
              height="28"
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
            {currentUser.coins || 0} Coins
          </h3>
        </div>

        <div style={{ maxWidth: "450px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
          <p style={{ marginBottom: "0.5rem" }}>💡 <strong>How to earn more coins:</strong></p>
          <ul style={{ paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
            <li>Conduct a mentoring session: <strong>+50 Coins</strong></li>
            <li>Attend a booked learning session: <strong>+20 Coins</strong></li>
            <li>Daily login check-in: <strong>+5 Coins</strong></li>
          </ul>
        </div>
      </div>

      {/* Success Modal/Banner */}
      {successRedeem && (
        <div
          className="glass-card animate-fade"
          style={{
            borderColor: "var(--color-cyan)",
            background: "linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)",
            marginBottom: "2rem",
            padding: "2rem",
            textAlign: "center"
          }}
        >
          <span style={{ fontSize: "2rem" }}>🎉</span>
          <h3 style={{ marginTop: "0.5rem", fontSize: "1.3rem" }}>Redemption Successful!</h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", margin: "0.5rem 0 1.5rem" }}>
            Here is your exclusive voucher code for <strong>{successRedeem.title}</strong>:
          </p>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "1rem",
              background: "rgba(0,0,0,0.3)",
              border: "1px solid rgba(255,255,255,0.1)",
              padding: "0.75rem 1.5rem",
              borderRadius: "8px",
              marginBottom: "1.5rem"
            }}
          >
            <span style={{ fontFamily: "monospace", fontSize: "1.2rem", fontWeight: 700, color: "#34d399", letterSpacing: "1px" }}>
              {successRedeem.code}
            </span>
            <button
              onClick={() => handleCopyCode(successRedeem.code)}
              className="btn btn-primary btn-sm"
              style={{ padding: "0.3rem 0.6rem", fontSize: "0.75rem" }}
            >
              Copy
            </button>
          </div>

          <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
            This code has also been saved to your redemption history below. You can copy it anytime.
          </p>
        </div>
      )}

      {/* Rewards Grid */}
      <div style={{ marginBottom: "4rem" }}>
        <h3 style={{ fontSize: "1.4rem", marginBottom: "1.5rem" }}>Available Vouchers</h3>
        <div className="grid-3">
          {mockRewards.map((reward) => (
            <RewardCard key={reward.id} reward={reward} onRedeem={handleRedeemClick} />
          ))}
        </div>
      </div>

      {/* Redemption History */}
      <div style={{ marginBottom: "5rem" }}>
        <h3 style={{ fontSize: "1.4rem", marginBottom: "1.5rem" }}>Redemption History</h3>
        {userRedeemed.length > 0 ? (
          <div>
            {userRedeemed.map((item) => (
              <div key={item.id} className="redeemed-item">
                <div className="redeemed-info">
                  <h4>{item.title}</h4>
                  <p>Redeemed on {item.date} • Cost: {item.cost} Coins</p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div className="coupon-code-box">{item.code}</div>
                  <button
                    onClick={() => handleCopyCode(item.code)}
                    className="btn btn-secondary btn-sm"
                    style={{ padding: "0.4rem 0.8rem", fontSize: "0.75rem" }}
                  >
                    Copy Code
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>You haven't redeemed any rewards yet. Teach sessions and attend slots to accumulate coins!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Rewards;
