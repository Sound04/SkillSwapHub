import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const Booking = () => {
  const { mentorId } = useParams();
  const { users, currentUser, bookSession } = useApp();
  const navigate = useNavigate();

  const [mentor, setMentor] = useState(null);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [skill, setSkill] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const timeSlots = [
    "09:00 - 10:00",
    "10:00 - 11:00",
    "11:00 - 12:00",
    "14:00 - 15:00",
    "15:00 - 16:00",
    "16:00 - 17:00",
    "17:00 - 18:00"
  ];

  useEffect(() => {
    if (mentorId && users.length > 0) {
      const foundMentor = users.find((u) => u.id === parseInt(mentorId));
      setMentor(foundMentor);
      if (foundMentor && foundMentor.skillsOffered?.length > 0) {
        setSkill(foundMentor.skillsOffered[0]); // Default to first skill offered
      }
    }
  }, [mentorId, users]);

  // Set min date to today
  const getMinDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = today.getMonth() + 1; // Months start at 0
    let dd = today.getDate();

    if (mm < 10) mm = '0' + mm;
    if (dd < 10) dd = '0' + dd;

    return `${yyyy}-${mm}-${dd}`;
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!currentUser) {
      setError("Please log in to book a session.");
      return;
    }

    if (!date) {
      setError("Please select a date.");
      return;
    }

    if (!timeSlot) {
      setError("Please select a time slot.");
      return;
    }

    if (!skill) {
      setError("Please select the skill you want to learn.");
      return;
    }

    const res = bookSession(mentor.id, date, timeSlot, skill);
    if (res.success) {
      setSuccess("Session booked successfully! Redirecting to dashboard...");
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } else {
      setError(res.message);
    }
  };

  if (!currentUser) {
    return (
      <div className="container" style={{ marginTop: "4rem", textAlign: "center" }}>
        <div className="glass-card animate-fade" style={{ maxWidth: "500px", margin: "0 auto" }}>
          <h2>Access Denied</h2>
          <p style={{ color: "var(--text-secondary)", margin: "1rem 0 2rem" }}>
            Please log in or create an account to book sessions.
          </p>
          <Link to="/login" className="btn btn-primary">
            Log In
          </Link>
        </div>
      </div>
    );
  }

  if (!mentor) {
    return (
      <div className="container" style={{ marginTop: "4rem", textAlign: "center" }}>
        <div className="glass-card animate-fade" style={{ maxWidth: "500px", margin: "0 auto" }}>
          <h2>Mentor Not Found</h2>
          <p style={{ color: "var(--text-secondary)", margin: "1rem 0 2rem" }}>
            The requested user profile does not exist or has been removed.
          </p>
          <Link to="/explore" className="btn btn-primary">
            Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container animate-fade">
      <div className="glass-card booking-card">
        <div className="booking-header">
          <h2>Book a Session</h2>
          <p>
            Schedule a 1-on-1 mentorship session with <strong>{mentor.name}</strong>
          </p>
        </div>

        {error && (
          <div style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.3)", color: "#f87171", padding: "0.75rem", borderRadius: "8px", marginBottom: "1.5rem", fontSize: "0.9rem", textAlign: "center" }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{ background: "rgba(16, 185, 129, 0.1)", border: "1px solid rgba(16, 185, 129, 0.3)", color: "#34d399", padding: "0.75rem", borderRadius: "8px", marginBottom: "1.5rem", fontSize: "0.9rem", textAlign: "center" }}>
            {success}
          </div>
        )}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            background: "rgba(255, 255, 255, 0.02)",
            border: "1px solid rgba(255, 255, 255, 0.05)",
            padding: "1rem",
            borderRadius: "12px",
            marginBottom: "2rem"
          }}
        >
          <div
            className="avatar-small"
            style={{ background: mentor.avatar, width: "48px", height: "48px", fontSize: "1.1rem" }}
          >
            {mentor.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h4 style={{ fontSize: "1.05rem" }}>{mentor.name}</h4>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
              {mentor.experienceLevel} • {mentor.category}
            </p>
          </div>
        </div>

        <form onSubmit={handleBookingSubmit}>
          <div className="form-group">
            <label htmlFor="skill-select">What skill do you want to learn?</label>
            <select
              id="skill-select"
              className="form-control"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
            >
              {mentor.skillsOffered?.map((s, idx) => (
                <option key={idx} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="date-input">Select Date</label>
            <input
              type="date"
              id="date-input"
              className="form-control"
              min={getMinDateString()}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Select Time Slot</label>
            <div className="time-slots-grid">
              {timeSlots.map((slot, index) => (
                <div
                  key={index}
                  className={`slot-btn ${timeSlot === slot ? "active" : ""}`}
                  onClick={() => setTimeSlot(slot)}
                >
                  {slot}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            <Link to="/explore" className="btn btn-secondary" style={{ flex: 1 }}>
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Booking;
