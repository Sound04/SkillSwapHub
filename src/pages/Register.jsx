import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    bio: "",
    experienceLevel: "Beginner",
    category: "Development",
    skillsOffered: [],
    skillsWanted: []
  });

  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const { register } = useApp();
  const navigate = useNavigate();

  // List of pre-defined popular skills to select from during registration
  const availableSkills = [
    "React", "JavaScript", "SQL", "HTML", "CSS", "Python",
    "UI/UX", "Figma", "Web Design", "Graphic Design",
    "Power BI", "Project Management", "Agile", "Public Speaking"
  ];

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSkillToggle = (skill, type) => {
    const targetArray = type === "offered" ? "skillsOffered" : "skillsWanted";
    setFormData((prev) => {
      const currentList = prev[targetArray];
      const newList = currentList.includes(skill)
        ? currentList.filter((s) => s !== skill)
        : [...currentList, skill];
      return { ...prev, [targetArray]: newList };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");

    if (!formData.name || !formData.email || !formData.password) {
      setError("Name, email, and password are required.");
      return;
    }

    if (formData.skillsOffered.length === 0 && formData.skillsWanted.length === 0) {
      setError("Please select at least one skill you offer or want to learn.");
      return;
    }

    const res = register(formData);
    if (res.success) {
      setSuccessMsg("Account created successfully! Redirecting to dashboard...");
      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="container auth-container animate-fade">
      <div className="glass-card auth-card" style={{ maxWidth: "550px" }}>
        <div className="auth-header">
          <h2>Create Account</h2>
          <p>Join SkillSwapHub and start trading knowledge with peers</p>
        </div>

        {error && (
          <div style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.3)", color: "#f87171", padding: "0.75rem", borderRadius: "8px", marginBottom: "1.5rem", fontSize: "0.9rem", textAlign: "center" }}>
            {error}
          </div>
        )}

        {successMsg && (
          <div style={{ background: "rgba(16, 185, 129, 0.1)", border: "1px solid rgba(16, 185, 129, 0.3)", color: "#34d399", padding: "0.75rem", borderRadius: "8px", marginBottom: "1.5rem", fontSize: "0.9rem", textAlign: "center" }}>
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              className="form-control"
              placeholder="e.g. Soundarya"
              value={formData.name}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="e.g. soundarya@skillswap.com"
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="bio">Short Bio</label>
            <textarea
              id="bio"
              className="form-control"
              placeholder="Tell others about your learning goals and professional background..."
              value={formData.bio}
              onChange={handleInputChange}
            />
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="experienceLevel">Experience Level</label>
              <select
                id="experienceLevel"
                className="form-control"
                value={formData.experienceLevel}
                onChange={handleInputChange}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Expert">Expert</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="category">Domain Category</label>
              <select
                id="category"
                className="form-control"
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Business">Business</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Skills Offered (Choose what you can teach)</label>
            <div className="skills-select-grid">
              {availableSkills.map((skill) => (
                <label key={`offer-${skill}`} className="skill-checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.skillsOffered.includes(skill)}
                    onChange={() => handleSkillToggle(skill, "offered")}
                  />
                  {skill}
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Skills Wanted (Choose what you want to learn)</label>
            <div className="skills-select-grid">
              {availableSkills.map((skill) => (
                <label key={`want-${skill}`} className="skill-checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.skillsWanted.includes(skill)}
                    onChange={() => handleSkillToggle(skill, "wanted")}
                  />
                  {skill}
                </label>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }}>
            Register & Start Swapping
          </button>
        </form>

        <div className="auth-footer">
          Already have an account?{" "}
          <Link to="/login" className="auth-link">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
