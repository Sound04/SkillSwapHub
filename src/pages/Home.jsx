import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SkillCard from "../components/SkillCard";
import { useApp } from "../context/AppContext";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { currentUser } = useApp();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate("/explore");
    }
  };

  const popularSkills = [
    { name: "React", category: "Development", count: 3, color: "var(--grad-primary)" },
    { name: "UI/UX", category: "Design", count: 2, color: "var(--grad-accent)" },
    { name: "Power BI", category: "Business", count: 1, color: "var(--grad-secondary)" },
    { name: "SQL", category: "Development", count: 2, color: "var(--grad-green)" },
    { name: "Figma", category: "Design", count: 1, color: "var(--grad-gold)" },
    { name: "Project Management", category: "Business", count: 1, color: "var(--grad-dark)" }
  ];

  return (
    <div className="animate-fade">
      {/* Hero Section */}
      <header className="hero section">
        <div className="container hero-content">
          <span className="hero-tag">🚀 Swap Skills, Earn Real Rewards</span>
          <h1 className="hero-title">
            Learn From Peers. <br />
            <span className="gradient-text">Share Your Expertise.</span>
          </h1>
          <p className="hero-subtitle">
            Connect with learners and experts worldwide. Exchange skills directly, book calendar slots, and earn Reward Coins redeemable for gift cards.
          </p>

          <div className="hero-cta">
            <Link to="/explore" className="btn btn-primary">
              Explore Skills
            </Link>
            {!currentUser && (
              <Link to="/register" className="btn btn-secondary">
                Join Community
              </Link>
            )}
            {currentUser && (
              <Link to="/dashboard" className="btn btn-secondary">
                Go to Dashboard
              </Link>
            )}
          </div>

          <form onSubmit={handleSearchSubmit} className="home-search">
            <input
              type="text"
              placeholder="What skill do you want to learn today? (e.g. React, UI/UX...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>
        </div>
      </header>

      {/* Popular Skills */}
      <section className="section" style={{ background: "rgba(0,0,0,0.2)" }}>
        <div className="container">
          <h2 className="home-section-title">Popular Skills</h2>
          <p className="home-section-subtitle">
            Get started by exploring some of the most in-demand skills in our community.
          </p>

          <div className="grid-3">
            {popularSkills.map((skill, index) => (
              <SkillCard
                key={index}
                name={skill.name}
                category={skill.category}
                count={skill.count}
                colorClass={skill.color}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="section">
        <div className="container">
          <h2 className="home-section-title">How It Works</h2>
          <p className="home-section-subtitle">
            SkillSwapHub is built on direct mutual exchange. Follow these simple steps to start swapping.
          </p>

          <div className="grid-4">
            <div className="glass-card" style={{ textAlign: "center" }}>
              <div style={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                background: "rgba(99, 102, 241, 0.1)",
                color: "var(--color-indigo)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.25rem",
                fontWeight: "bold",
                fontSize: "1.2rem"
              }}>
                1
              </div>
              <h3 style={{ marginBottom: "0.5rem" }}>Create Profile</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Sign up and list the skills you want to teach (Offer) and what you want to learn (Want).
              </p>
            </div>

            <div className="glass-card" style={{ textAlign: "center" }}>
              <div style={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                background: "rgba(6, 182, 212, 0.1)",
                color: "var(--color-cyan)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.25rem",
                fontWeight: "bold",
                fontSize: "1.2rem"
              }}>
                2
              </div>
              <h3 style={{ marginBottom: "0.5rem" }}>Connect & Follow</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Browse mentors, follow profiles, and send connection requests to start matching.
              </p>
            </div>

            <div className="glass-card" style={{ textAlign: "center" }}>
              <div style={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                background: "rgba(236, 72, 153, 0.1)",
                color: "var(--color-pink)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.25rem",
                fontWeight: "bold",
                fontSize: "1.2rem"
              }}>
                3
              </div>
              <h3 style={{ marginBottom: "0.5rem" }}>Book & Learn</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Schedule calendar sessions. Complete the meeting to earn +50 coins (mentor) or +20 coins (student).
              </p>
            </div>

            <div className="glass-card" style={{ textAlign: "center" }}>
              <div style={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                background: "rgba(245, 158, 11, 0.1)",
                color: "#fbbf24",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1.25rem",
                fontWeight: "bold",
                fontSize: "1.2rem"
              }}>
                4
              </div>
              <h3 style={{ marginBottom: "0.5rem" }}>Redeem Rewards</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Spend your earned coins in the Rewards Store for real gift vouchers (Amazon, Flipkart, etc.).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="section" style={{ background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="container">
          <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Ready to share and grow?</h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: "2rem", maxWidth: "600px", margin: "0 auto 2rem" }}>
            Join a thriving community of builders, designers, analysts, and project managers today. Swap knowledge, no credit cards required.
          </p>
          {!currentUser ? (
            <Link to="/register" className="btn btn-primary">
              Get Started Now
            </Link>
          ) : (
            <Link to="/explore" className="btn btn-primary">
              Explore Active Mentors
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
