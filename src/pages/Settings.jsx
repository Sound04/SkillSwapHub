import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const Settings = () => {
  const { currentUser, updateProfile } = useApp();
  const [activeTab, setActiveTab] = useState("account");
  const [passwordData, setPasswordData] = useState({ current: "", new: "", confirm: "" });
  const [notifPreferences, setNotifPreferences] = useState({
    sessions: true,
    connections: true,
    marketing: false,
    rewards: true
  });
  const [isPublic, setIsPublic] = useState(true);
  const [toast, setToast] = useState("");

  if (!currentUser) {
    return (
      <div className="container" style={{ marginTop: "4rem", textAlign: "center" }}>
        <div className="glass-card animate-fade" style={{ maxWidth: "500px", margin: "0 auto" }}>
          <h2>Access Denied</h2>
          <p style={{ color: "var(--text-secondary)", margin: "1rem 0 2rem" }}>
            Please log in or create an account to manage your settings.
          </p>
          <Link to="/login" className="btn btn-primary">
            Log In
          </Link>
        </div>
      </div>
    );
  }

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!passwordData.current || !passwordData.new || !passwordData.confirm) {
      showToast("Please fill in all password fields.");
      return;
    }
    if (passwordData.current !== currentUser.password) {
      showToast("Incorrect current password.");
      return;
    }
    if (passwordData.new !== passwordData.confirm) {
      showToast("New passwords do not match.");
      return;
    }
    updateProfile({ password: passwordData.new });
    showToast("Password updated successfully!");
    setPasswordData({ current: "", new: "", confirm: "" });
  };

  const handleNotifToggle = (key) => {
    setNotifPreferences((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      showToast("Notification preferences updated.");
      return updated;
    });
  };

  const handlePrivacyToggle = () => {
    setIsPublic((prev) => {
      const updated = !prev;
      showToast(`Profile visibility set to ${updated ? "Public" : "Private"}.`);
      return updated;
    });
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <div className="container animate-fade" style={{ marginBottom: "5rem" }}>
      {toast && <div className="toast-msg">{toast}</div>}

      <div className="section" style={{ paddingBottom: "2rem" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>Account Settings</h2>
        <p style={{ color: "var(--text-secondary)" }}>
          Manage your login details, communication settings, and system preferences.
        </p>
      </div>

      <div className="settings-grid">
        {/* Settings Left Navigation */}
        <aside className="glass-card" style={{ height: "fit-content", padding: "1rem" }}>
          <ul className="settings-nav">
            <li
              className={`settings-nav-item ${activeTab === "account" ? "active" : ""}`}
              onClick={() => setActiveTab("account")}
            >
              🔒 Security & Login
            </li>
            <li
              className={`settings-nav-item ${activeTab === "notifications" ? "active" : ""}`}
              onClick={() => setActiveTab("notifications")}
            >
              🔔 Notifications
            </li>
            <li
              className={`settings-nav-item ${activeTab === "privacy" ? "active" : ""}`}
              onClick={() => setActiveTab("privacy")}
            >
              👁️ Privacy Settings
            </li>
          </ul>
        </aside>

        {/* Settings Content Area */}
        <main className="glass-card">
          {activeTab === "account" && (
            <div className="animate-fade">
              <h3 className="settings-section-title">Security & Credentials</h3>
              
              <div className="form-group">
                <label>Email Address (Cannot be changed)</label>
                <input
                  type="email"
                  className="form-control"
                  value={currentUser.email}
                  disabled
                  style={{ opacity: 0.6, cursor: "not-allowed" }}
                />
              </div>

              <form onSubmit={handlePasswordSubmit} style={{ marginTop: "2rem" }}>
                <h4 style={{ fontSize: "1.05rem", marginBottom: "1rem", color: "var(--text-secondary)" }}>Update Password</h4>
                
                <div className="form-group">
                  <label htmlFor="currentPass">Current Password</label>
                  <input
                    type="password"
                    id="currentPass"
                    className="form-control"
                    placeholder="••••••••"
                    value={passwordData.current}
                    onChange={(e) => setPasswordData(prev => ({ ...prev, current: e.target.value }))}
                  />
                </div>

                <div className="grid-2">
                  <div className="form-group">
                    <label htmlFor="newPass">New Password</label>
                    <input
                      type="password"
                      id="newPass"
                      className="form-control"
                      placeholder="••••••••"
                      value={passwordData.new}
                      onChange={(e) => setPasswordData(prev => ({ ...prev, new: e.target.value }))}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="confirmPass">Confirm New Password</label>
                    <input
                      type="password"
                      id="confirmPass"
                      className="form-control"
                      placeholder="••••••••"
                      value={passwordData.confirm}
                      onChange={(e) => setPasswordData(prev => ({ ...prev, confirm: e.target.value }))}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: "1rem" }}>
                  Change Password
                </button>
              </form>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="animate-fade">
              <h3 className="settings-section-title">Notification Preferences</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                Select how you'd like to stay informed about connection changes, bookings, and rewards.
              </p>

              <div className="toggle-group">
                <div className="toggle-info">
                  <h4>Session Reminders</h4>
                  <p>Receive notifications 1 hour before scheduled sessions</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={notifPreferences.sessions}
                    onChange={() => handleNotifToggle("sessions")}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="toggle-group">
                <div className="toggle-info">
                  <h4>Connection Alerts</h4>
                  <p>Get notified when someone sends or accepts connection requests</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={notifPreferences.connections}
                    onChange={() => handleNotifToggle("connections")}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="toggle-group">
                <div className="toggle-info">
                  <h4>Rewards Store Announcements</h4>
                  <p>Hear about new discount coupons and voucher code updates</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={notifPreferences.rewards}
                    onChange={() => handleNotifToggle("rewards")}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="toggle-group">
                <div className="toggle-info">
                  <h4>Marketing Digests</h4>
                  <p>Weekly tips on how to teach effectively and earn more coins</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={notifPreferences.marketing}
                    onChange={() => handleNotifToggle("marketing")}
                  />
                  <span className="slider"></span>
                </label>
              </div>
            </div>
          )}

          {activeTab === "privacy" && (
            <div className="animate-fade">
              <h3 className="settings-section-title">Privacy & Profile Visibility</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                Control how your profile and skills look to other searchers.
              </p>

              <div className="toggle-group">
                <div className="toggle-info">
                  <h4>Make Profile Public</h4>
                  <p>Allow other users to search for you by skill and send requests</p>
                </div>
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={isPublic}
                    onChange={handlePrivacyToggle}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div style={{ marginTop: "3rem", padding: "1.5rem", border: "1px dashed rgba(239, 68, 68, 0.3)", borderRadius: "10px", background: "rgba(239, 68, 68, 0.02)" }}>
                <h4 style={{ color: "#f87171", fontSize: "1rem", marginBottom: "0.5rem" }}>Danger Zone</h4>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.8rem", marginBottom: "1.25rem" }}>
                  Deleting your account clears all accumulated reward coins, session history, and active connections permanently.
                </p>
                <button
                  onClick={() => showToast("Simulated Action: Account deletion is disabled in preview mode.")}
                  className="btn btn-danger btn-sm"
                >
                  Delete Account
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Settings;
