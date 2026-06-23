import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const UserCard = ({ user }) => {
  const { currentUser, sendConnectionRequest, acceptConnectionRequest, followUser } = useApp();

  if (!user) return null;

  const isOwnProfile = currentUser && currentUser.id === user.id;
  const isConnected = currentUser && currentUser.connections?.includes(user.id);
  const isRequestSent = currentUser && currentUser.requestsSent?.includes(user.id);
  const isRequestReceived = currentUser && currentUser.requestsReceived?.includes(user.id);
  const isFollowing = currentUser && currentUser.following?.includes(user.id);

  const handleConnectClick = (e) => {
    e.preventDefault();
    if (!currentUser) return;
    if (isRequestReceived) {
      acceptConnectionRequest(user.id);
    } else {
      sendConnectionRequest(user.id);
    }
  };

  const handleFollowClick = (e) => {
    e.preventDefault();
    if (!currentUser) return;
    followUser(user.id);
  };

  return (
    <div className="glass-card user-card animate-fade">
      <div className="user-card-header">
        <div
          className="user-avatar-large"
          style={{ background: user.avatar || "var(--grad-primary)" }}
        >
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="user-details">
          <h3>{user.name}</h3>
          <span className="exp-badge">{user.experienceLevel}</span>
        </div>
      </div>

      <p className="user-bio">{user.bio}</p>

      <div className="skills-wrapper">
        <div className="skills-label">Offers</div>
        <div className="skills-list">
          {user.skillsOffered?.map((skill, idx) => (
            <span key={idx} className="skill-tag offered">
              {skill}
            </span>
          ))}
        </div>

        <div className="skills-label">Wants</div>
        <div className="skills-list">
          {user.skillsWanted?.map((skill, idx) => (
            <span key={idx} className="skill-tag wanted">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {!isOwnProfile && currentUser && (
        <div className="user-card-footer">
          <button
            onClick={handleConnectClick}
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
            style={{ flex: 1 }}
          >
            {isConnected ? (
              <>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ marginRight: 4 }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Connected
              </>
            ) : isRequestSent ? (
              "Requested"
            ) : isRequestReceived ? (
              "Accept"
            ) : (
              "Connect"
            )}
          </button>

          <button
            onClick={handleFollowClick}
            className={`btn btn-sm btn-secondary`}
            title={isFollowing ? "Unfollow" : "Follow"}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill={isFollowing ? "var(--color-pink)" : "none"}
              stroke={isFollowing ? "var(--color-pink)" : "currentColor"}
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>

          <Link to={`/book/${user.id}`} style={{ flex: 1 }}>
            <button className="btn btn-sm btn-secondary" style={{ width: "100%" }}>
              Book Slot
            </button>
          </Link>
        </div>
      )}

      {!currentUser && (
        <div className="user-card-footer">
          <Link to="/login" style={{ width: "100%" }}>
            <button className="btn btn-sm btn-primary" style={{ width: "100%" }}>
              Connect & Learn
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default UserCard;
