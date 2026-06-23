import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const Dashboard = () => {
  const {
    currentUser,
    users,
    sessions,
    completeSession,
    cancelSession,
    claimDailyLogin,
    acceptConnectionRequest,
    rejectConnectionRequest
  } = useApp();

  const [toast, setToast] = useState("");

  if (!currentUser) {
    return (
      <div className="container" style={{ marginTop: "4rem", textAlign: "center" }}>
        <div className="glass-card animate-fade" style={{ maxWidth: "500px", margin: "0 auto" }}>
          <h2>Access Denied</h2>
          <p style={{ color: "var(--text-secondary)", margin: "1rem 0 2rem" }}>
            Please log in or create an account to view your dashboard.
          </p>
          <Link to="/login" className="btn btn-primary">
            Log In
          </Link>
        </div>
      </div>
    );
  }

  // Calculate user stats
  const coinBalance = currentUser.coins || 0;
  const connectionsCount = currentUser.connections?.length || 0;
  const skillsLearnedCount = currentUser.skillsLearned?.length || 0;

  // Filter user sessions (where currentUser is mentor OR student)
  const userSessions = sessions.filter(
    (s) => s.mentorId === currentUser.id || s.studentId === currentUser.id
  );
  
  const upcomingSessions = userSessions.filter((s) => s.status === "pending");
  const pastSessions = userSessions.filter((s) => s.status !== "pending");

  // Get details of incoming requests
  const incomingRequests = users.filter((u) =>
    currentUser.requestsReceived?.includes(u.id)
  );

  // Get details of connection users
  const connectionUsers = users.filter((u) =>
    currentUser.connections?.includes(u.id)
  );

  const handleClaimDaily = () => {
    const res = claimDailyLogin();
    if (res.success) {
      showToast("Daily Claim successful! +5 Coins awarded.");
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

  const isDailyClaimed = () => {
    const todayStr = new Date().toDateString();
    return currentUser.lastDailyClaim === todayStr;
  };

  return (
    <div className="container animate-fade">
      {/* Toast Alert */}
      {toast && <div className="toast-msg">{toast}</div>}

      <div style={{ marginTop: "3rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h2>Welcome back, <span className="gradient-text">{currentUser.name}</span></h2>
          <p style={{ color: "var(--text-secondary)" }}>Here's your learning and teaching summary.</p>
        </div>
        
        <Link to="/explore" className="btn btn-primary btn-sm">
          🔍 Find Mentors
        </Link>
      </div>

      {/* Stats Counter Row */}
      <div className="stats-grid" style={{ marginTop: "2rem" }}>
        <div className="glass-card stat-card">
          <div className="stat-val" style={{ color: "#fbbf24" }}>{coinBalance}</div>
          <div className="stat-lbl">Total Coins</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-val" style={{ color: "var(--color-indigo)" }}>{connectionsCount}</div>
          <div className="stat-lbl">Connections</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-val" style={{ color: "var(--color-cyan)" }}>{upcomingSessions.length}</div>
          <div className="stat-lbl">Upcoming Sessions</div>
        </div>
        <div className="glass-card stat-card">
          <div className="stat-val" style={{ color: "var(--color-pink)" }}>{skillsLearnedCount}</div>
          <div className="stat-lbl">Skills Learned</div>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Left Column: Sessions and Incoming Requests */}
        <div>
          {/* Daily Login Claim */}
          <div className="glass-card claim-daily-card animate-fade">
            <h3>Daily Login Coins</h3>
            <p>Claim your daily learning reward. Consistency is key to mastering new skills!</p>
            <button
              onClick={handleClaimDaily}
              disabled={isDailyClaimed()}
              className="btn btn-primary"
            >
              {isDailyClaimed() ? "Claimed Today (+5)" : "Claim Daily 5 Coins"}
            </button>
          </div>

          {/* Incoming requests */}
          {incomingRequests.length > 0 && (
            <div className="dashboard-section">
              <h3 className="dashboard-section-title">Connection Requests</h3>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {incomingRequests.map((reqUser) => (
                  <div key={reqUser.id} className="request-item">
                    <div className="request-user-info">
                      <div
                        className="avatar-small"
                        style={{ background: reqUser.avatar || "var(--grad-primary)" }}
                      >
                        {reqUser.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4>{reqUser.name}</h4>
                        <p>{reqUser.experienceLevel} • Offers: {reqUser.skillsOffered?.slice(0, 2).join(", ")}</p>
                      </div>
                    </div>
                    <div className="request-actions">
                      <button
                        onClick={() => acceptConnectionRequest(reqUser.id)}
                        className="btn btn-sm btn-success"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => rejectConnectionRequest(reqUser.id)}
                        className="btn btn-sm btn-danger"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Upcoming sessions */}
          <div className="dashboard-section">
            <h3 className="dashboard-section-title">Upcoming Learning Sessions</h3>
            {upcomingSessions.length > 0 ? (
              <div>
                {upcomingSessions.map((sess) => {
                  const isMentor = sess.mentorId === currentUser.id;
                  return (
                    <div key={sess.id} className="session-item">
                      <div className="session-info">
                        <h4>{sess.skill} Session</h4>
                        <div className="session-meta">
                          <span>
                            👤 {isMentor ? `Student: ${sess.studentName}` : `Mentor: ${sess.mentorName}`}
                          </span>
                          <span>📅 {sess.date}</span>
                          <span>⏰ {sess.timeSlot}</span>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <span className="session-status pending">Pending</span>
                        {isMentor && (
                          <button
                            onClick={() => {
                              completeSession(sess.id);
                              showToast(`Completed! Earned +50 Coins (Teaching reward)`);
                            }}
                            className="btn btn-sm btn-success"
                          >
                            Complete
                          </button>
                        )}
                        <button
                          onClick={() => {
                            cancelSession(sess.id);
                            showToast("Session cancelled.");
                          }}
                          className="btn btn-sm btn-danger"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state">
                <p>No upcoming sessions booked. Explore skills to find a mentor or wait for connection requests!</p>
              </div>
            )}
          </div>

          {/* Past/Completed sessions */}
          <div className="dashboard-section">
            <h3 className="dashboard-section-title">Session History</h3>
            {pastSessions.length > 0 ? (
              <div>
                {pastSessions.map((sess) => {
                  const isMentor = sess.mentorId === currentUser.id;
                  return (
                    <div key={sess.id} className="session-item" style={{ opacity: 0.8 }}>
                      <div className="session-info">
                        <h4>{sess.skill} Session</h4>
                        <div className="session-meta">
                          <span>
                            👤 {isMentor ? `Student: ${sess.studentName}` : `Mentor: ${sess.mentorName}`}
                          </span>
                          <span>📅 {sess.date}</span>
                          <span>⏰ {sess.timeSlot}</span>
                        </div>
                      </div>
                      <span className={`session-status ${sess.status}`}>
                        {sess.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state">
                <p>No session history available yet.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Connection Directory */}
        <aside>
          <div className="glass-card">
            <h3 style={{ fontSize: "1.2rem", marginBottom: "1.25rem" }}>Active Connections</h3>
            {connectionUsers.length > 0 ? (
              <div>
                {connectionUsers.map((cUser) => (
                  <div
                    key={cUser.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0.75rem 0",
                      borderBottom: "1px solid rgba(255,255,255,0.05)"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <div
                        className="avatar-small"
                        style={{ background: cUser.avatar }}
                      >
                        {cUser.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <Link to={`/profile/${cUser.id}`} style={{ fontWeight: 600, fontSize: "0.95rem" }} className="auth-link">
                          {cUser.name}
                        </Link>
                        <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                          {cUser.experienceLevel} • {cUser.category}
                        </p>
                      </div>
                    </div>
                    <Link to={`/book/${cUser.id}`} className="btn btn-sm btn-secondary" style={{ padding: "0.4rem 0.8rem", fontSize: "0.75rem" }}>
                      Book Slot
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state" style={{ padding: "1.5rem" }}>
                <p style={{ fontSize: "0.8rem" }}>No active connections. Try matching with peers on the Explore page!</p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;
