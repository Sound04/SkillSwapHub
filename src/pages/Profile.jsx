import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const Profile = () => {
  const { id } = useParams();
  const {
    currentUser,
    users,
    updateProfile,
    sendConnectionRequest,
    acceptConnectionRequest,
    followUser
  } = useApp();

  const [profileUser, setProfileUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: "",
    bio: "",
    experienceLevel: "Beginner",
    category: "Development",
    skillsOffered: [],
    skillsWanted: []
  });
  
  const [newOfferSkill, setNewOfferSkill] = useState("");
  const [newWantSkill, setNewWantSkill] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Determine if viewing own profile
  const isOwnProfile = !id || (currentUser && currentUser.id === parseInt(id));

  useEffect(() => {
    if (isOwnProfile) {
      setProfileUser(currentUser);
      if (currentUser) {
        setEditData({
          name: currentUser.name || "",
          bio: currentUser.bio || "",
          experienceLevel: currentUser.experienceLevel || "Beginner",
          category: currentUser.category || "Development",
          skillsOffered: currentUser.skillsOffered || [],
          skillsWanted: currentUser.skillsWanted || []
        });
      }
    } else {
      const foundUser = users.find((u) => u.id === parseInt(id));
      setProfileUser(foundUser);
    }
  }, [id, currentUser, users, isOwnProfile]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setEditData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!editData.name.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    updateProfile(editData);
    setSuccess("Profile updated successfully!");
    setIsEditing(false);
    setTimeout(() => setSuccess(""), 3000);
  };

  // Add a skill to Offered
  const handleAddOfferSkill = () => {
    if (newOfferSkill.trim() && !editData.skillsOffered.includes(newOfferSkill.trim())) {
      setEditData((prev) => ({
        ...prev,
        skillsOffered: [...prev.skillsOffered, newOfferSkill.trim()]
      }));
      setNewOfferSkill("");
    }
  };

  // Remove a skill from Offered
  const handleRemoveOfferSkill = (skill) => {
    setEditData((prev) => ({
      ...prev,
      skillsOffered: prev.skillsOffered.filter((s) => s !== skill)
    }));
  };

  // Add a skill to Wanted
  const handleAddWantSkill = () => {
    if (newWantSkill.trim() && !editData.skillsWanted.includes(newWantSkill.trim())) {
      setEditData((prev) => ({
        ...prev,
        skillsWanted: [...prev.skillsWanted, newWantSkill.trim()]
      }));
      setNewWantSkill("");
    }
  };

  // Remove a skill from Wanted
  const handleRemoveWantSkill = (skill) => {
    setEditData((prev) => ({
      ...prev,
      skillsWanted: prev.skillsWanted.filter((s) => s !== skill)
    }));
  };

  if (!profileUser) {
    return (
      <div className="container" style={{ marginTop: "4rem", textAlign: "center" }}>
        <div className="glass-card animate-fade" style={{ maxWidth: "500px", margin: "0 auto" }}>
          <h2>Profile Not Found</h2>
          <p style={{ color: "var(--text-secondary)", margin: "1rem 0 2rem" }}>
            Please make sure you are logged in, or check the URL parameter.
          </p>
          <Link to="/login" className="btn btn-primary">
            Log In
          </Link>
        </div>
      </div>
    );
  }

  // Relations if viewing someone else
  const isConnected = currentUser && currentUser.connections?.includes(profileUser.id);
  const isRequestSent = currentUser && currentUser.requestsSent?.includes(profileUser.id);
  const isRequestReceived = currentUser && currentUser.requestsReceived?.includes(profileUser.id);
  const isFollowing = currentUser && currentUser.following?.includes(profileUser.id);

  return (
    <div className="container profile-container animate-fade" style={{ marginBottom: "5rem" }}>
      {success && (
        <div style={{ background: "rgba(16, 185, 129, 0.1)", border: "1px solid rgba(16, 185, 129, 0.3)", color: "#34d399", padding: "0.75rem", borderRadius: "8px", marginBottom: "1.5rem", fontSize: "0.9rem", textAlign: "center" }}>
          {success}
        </div>
      )}

      {error && (
        <div style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.3)", color: "#f87171", padding: "0.75rem", borderRadius: "8px", marginBottom: "1.5rem", fontSize: "0.9rem", textAlign: "center" }}>
          {error}
        </div>
      )}

      <div className="glass-card">
        {!isEditing ? (
          /* View Profile Mode */
          <div className="profile-card-large animate-fade">
            <div className="profile-left-col">
              <div
                className="profile-avatar-giant"
                style={{ background: profileUser.avatar || "var(--grad-primary)" }}
              >
                {profileUser.name.charAt(0).toUpperCase()}
              </div>

              <span className="exp-badge" style={{ fontSize: "0.85rem", padding: "0.4rem 0.8rem", borderRadius: "6px" }}>
                {profileUser.experienceLevel}
              </span>

              <div className="profile-stats-mini">
                <div className="profile-stat-box">
                  <h4>{profileUser.connections?.length || 0}</h4>
                  <p>Connections</p>
                </div>
                <div className="profile-stat-box">
                  <h4>{profileUser.following?.length || 0}</h4>
                  <p>Following</p>
                </div>
                <div className="profile-stat-box">
                  <h4>{profileUser.followers?.length || 0}</h4>
                  <p>Followers</p>
                </div>
              </div>
            </div>

            <div className="profile-details-col">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
                <div>
                  <h2>{profileUser.name}</h2>
                  <p style={{ color: "var(--color-indigo)", fontWeight: 600, fontSize: "0.95rem", marginBottom: "1rem" }}>
                    Category: {profileUser.category}
                  </p>
                </div>

                {isOwnProfile ? (
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button onClick={() => setIsEditing(true)} className="btn btn-secondary btn-sm">
                      ✏️ Edit Profile
                    </button>
                    <Link to="/settings" className="btn btn-secondary btn-sm">
                      ⚙️ Settings
                    </Link>
                  </div>
                ) : (
                  currentUser && (
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button
                        onClick={() => isRequestReceived ? acceptConnectionRequest(profileUser.id) : sendConnectionRequest(profileUser.id)}
                        disabled={isConnected || isRequestSent}
                        className={`btn btn-sm ${
                          isConnected
                            ? "btn-secondary"
                            : isRequestSent
                            ? "btn-secondary"
                            : isRequestReceived
                            ? "btn-success"
                            : "btn-primary"
                        }`}
                      >
                        {isConnected ? "Connected" : isRequestSent ? "Requested" : isRequestReceived ? "Accept Connection" : "Connect"}
                      </button>

                      <button
                        onClick={() => followUser(profileUser.id)}
                        className="btn btn-sm btn-secondary"
                      >
                        {isFollowing ? "💔 Unfollow" : "💖 Follow"}
                      </button>

                      <Link to={`/book/${profileUser.id}`}>
                        <button className="btn btn-sm btn-secondary">Book Session</button>
                      </Link>
                    </div>
                  )
                )}
              </div>

              <div className="profile-section-block">
                <h3>Bio</h3>
                <p className="profile-bio-text">{profileUser.bio}</p>
              </div>

              <div className="grid-2">
                <div className="profile-section-block">
                  <h3>Skills Offered</h3>
                  <div className="profile-skills-grid">
                    {profileUser.skillsOffered?.map((skill, idx) => (
                      <span key={idx} className="profile-skill-badge offered">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="profile-section-block">
                  <h3>Skills Wanted</h3>
                  <div className="profile-skills-grid">
                    {profileUser.skillsWanted?.map((skill, idx) => (
                      <span key={idx} className="profile-skill-badge wanted">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {profileUser.skillsLearned?.length > 0 && (
                <div className="profile-section-block" style={{ marginTop: "1rem" }}>
                  <h3>Skills Learned on Platform</h3>
                  <div className="profile-skills-grid">
                    {profileUser.skillsLearned.map((skill, idx) => (
                      <span key={idx} className="profile-skill-badge learned">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Reviews Section */}
              {profileUser.reviews && profileUser.reviews.length > 0 && (
                <div className="profile-section-block" style={{ marginTop: "2rem" }}>
                  <h3>Session Reviews</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {profileUser.reviews.map((rev, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: "rgba(255, 255, 255, 0.02)",
                          border: "1px solid rgba(255,255,255,0.04)",
                          padding: "1rem",
                          borderRadius: "10px"
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.25rem", fontSize: "0.85rem" }}>
                          <strong>{rev.from}</strong>
                          <span style={{ color: "#fbbf24" }}>{"★".repeat(rev.rating)}</span>
                        </div>
                        <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>"{rev.comment}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Edit Profile Mode */
          <form onSubmit={handleSave} className="animate-fade">
            <h3 style={{ fontSize: "1.4rem", marginBottom: "1.5rem" }}>Edit Profile Details</h3>

            <div className="form-group">
              <label htmlFor="name">Display Name</label>
              <input
                type="text"
                id="name"
                className="form-control"
                value={editData.name}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="bio">Bio</label>
              <textarea
                id="bio"
                className="form-control"
                value={editData.bio}
                onChange={handleInputChange}
              />
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label htmlFor="experienceLevel">Experience Level</label>
                <select
                  id="experienceLevel"
                  className="form-control"
                  value={editData.experienceLevel}
                  onChange={handleInputChange}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="category">Category Domain</label>
                <select
                  id="category"
                  className="form-control"
                  value={editData.category}
                  onChange={handleInputChange}
                >
                  <option value="Development">Development</option>
                  <option value="Design">Design</option>
                  <option value="Business">Business</option>
                </select>
              </div>
            </div>

            {/* Editable Skills Offered */}
            <div className="form-group">
              <label>Skills Offered</label>
              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem" }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Node.js, Python..."
                  value={newOfferSkill}
                  onChange={(e) => setNewOfferSkill(e.target.value)}
                  onKeyDown={(e) => { if(e.key === 'Enter') { e.preventDefault(); handleAddOfferSkill(); } }}
                />
                <button type="button" onClick={handleAddOfferSkill} className="btn btn-secondary">
                  Add
                </button>
              </div>
              <div className="profile-skills-grid">
                {editData.skillsOffered.map((skill, idx) => (
                  <span
                    key={idx}
                    className="profile-skill-badge offered"
                    style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}
                    onClick={() => handleRemoveOfferSkill(skill)}
                    title="Click to remove"
                  >
                    {skill} &times;
                  </span>
                ))}
              </div>
            </div>

            {/* Editable Skills Wanted */}
            <div className="form-group">
              <label>Skills Wanted</label>
              <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.75rem" }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. UI/UX, Data Science..."
                  value={newWantSkill}
                  onChange={(e) => setNewWantSkill(e.target.value)}
                  onKeyDown={(e) => { if(e.key === 'Enter') { e.preventDefault(); handleAddWantSkill(); } }}
                />
                <button type="button" onClick={handleAddWantSkill} className="btn btn-secondary">
                  Add
                </button>
              </div>
              <div className="profile-skills-grid">
                {editData.skillsWanted.map((skill, idx) => (
                  <span
                    key={idx}
                    className="profile-skill-badge wanted"
                    style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}
                    onClick={() => handleRemoveWantSkill(skill)}
                    title="Click to remove"
                  >
                    {skill} &times;
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                Save Changes
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;
