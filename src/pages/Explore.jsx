import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import UserCard from "../components/UserCard";

const Explore = () => {
  const { users, currentUser } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  // Load initial search query from URL parameter if present
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [experience, setExperience] = useState(searchParams.get("experience") || "All");
  const [filteredUsers, setFilteredUsers] = useState([]);

  useEffect(() => {
    // Filter users based on query state
    let result = [...users];

    // Remove current user from explore list
    if (currentUser) {
      result = result.filter((u) => u.id !== currentUser.id);
    }

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.skillsOffered.some((skill) => skill.toLowerCase().includes(query)) ||
          user.skillsWanted.some((skill) => skill.toLowerCase().includes(query)) ||
          (user.bio && user.bio.toLowerCase().includes(query))
      );
    }

    if (category !== "All") {
      result = result.filter((user) => user.category?.toLowerCase() === category.toLowerCase());
    }

    if (experience !== "All") {
      result = result.filter((user) => user.experienceLevel?.toLowerCase() === experience.toLowerCase());
    }

    setFilteredUsers(result);
  }, [users, search, category, experience, currentUser]);

  // Update search states if search parameters change in URL
  useEffect(() => {
    const urlQuery = searchParams.get("search");
    if (urlQuery !== null) setSearch(urlQuery);
  }, [searchParams]);

  const handleClearFilters = () => {
    setSearch("");
    setCategory("All");
    setExperience("All");
    setSearchParams({});
  };

  return (
    <div className="container animate-fade">
      <div className="section" style={{ paddingBottom: "2rem" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Explore Mentors & Peers</h2>
        <p style={{ color: "var(--text-secondary)" }}>
          Find active users offering skills you want to learn, or connect with peers looking for your expertise.
        </p>
      </div>

      <div className="explore-layout" style={{ marginBottom: "5rem" }}>
        {/* Filter Sidebar */}
        <aside className="glass-card filter-sidebar">
          <h3 className="filter-title">Filters</h3>

          <div className="form-group">
            <label htmlFor="search-input">Skill or Name</label>
            <input
              type="text"
              id="search-input"
              className="form-control"
              placeholder="e.g. React, Priya..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="category-select">Category</label>
            <select
              id="category-select"
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Development">Development</option>
              <option value="Design">Design</option>
              <option value="Business">Business</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="experience-select">Experience Level</label>
            <select
              id="experience-select"
              className="form-control"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Expert">Expert</option>
            </select>
          </div>

          <button
            onClick={handleClearFilters}
            className="btn btn-secondary btn-sm"
            style={{ width: "100%", marginTop: "1rem" }}
          >
            Clear Filters
          </button>
        </aside>

        {/* Results Main Section */}
        <main>
          <div className="search-results-info">
            <p>
              Found <strong>{filteredUsers.length}</strong> matching{" "}
              {filteredUsers.length === 1 ? "profile" : "profiles"}
            </p>
          </div>

          {filteredUsers.length > 0 ? (
            <div className="grid-2">
              {filteredUsers.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "var(--text-muted)", marginBottom: "1rem" }}
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <h3>No Profiles Found</h3>
              <p style={{ marginTop: "0.5rem" }}>
                We couldn't find any users matching your filter combination. Try clearing some filters or searching for another skill.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Explore;
