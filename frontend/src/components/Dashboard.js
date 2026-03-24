import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authAPI } from "../services/api";

function Dashboard({ onLogout }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await authAPI.getCurrentUser();
        setUser(response.data);
      } catch (err) {
        setError("Failed to load user data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      onLogout();
      navigate("/login");
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="dashboard">
          <div className="dashboard-header">
            <div style={{ fontSize: "20px" }}>Loading...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Welcome to NoteShare! 📝</h1>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            {user && (
              <div className="user-info">
                <div className="user-name">👤 {user.username}</div>
                <div className="user-email">{user.email}</div>
              </div>
            )}
            <button className="btn-logout" onClick={handleLogout}>
              Logout 🚪
            </button>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="welcome-message">
            Hello, <strong>{user?.username}</strong>! 👋
          </div>
          <div className="dashboard-message">
            You have successfully logged in to NoteShare
          </div>

          {error && <div className="error-message">{error}</div>}

          <ul className="features-list">
            <li>Create and share your notes with others</li>
            <li>Collaborate on documents in real-time</li>
            <li>Organize your notes in collections</li>
            <li>Access your notes from anywhere</li>
            <li>Keep your data secure with encryption</li>
            <li>Export notes in multiple formats</li>
          </ul>

          <div
            style={{
              marginTop: "30px",
              padding: "20px",
              background: "#f5f5f5",
              borderRadius: "8px",
              textAlign: "left",
            }}
          >
            <h3 style={{ color: "#333", marginBottom: "15px" }}>
              📊 Your Account Information
            </h3>
            <div style={{ color: "#666", fontSize: "14px", lineHeight: "1.8" }}>
              <p>
                <strong>Username:</strong> {user?.username}
              </p>
              <p>
                <strong>Email:</strong> {user?.email}
              </p>
              <p>
                <strong>Account Created:</strong>{" "}
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : "N/A"}
              </p>
              <p>
                <strong>Last Updated:</strong>{" "}
                {user?.updatedAt
                  ? new Date(user.updatedAt).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
