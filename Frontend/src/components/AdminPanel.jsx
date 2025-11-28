import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AdminPanel.css";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState(null);
  const [progress, setProgress] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userReport, setUserReport] = useState(null);
  const [platformReport, setPlatformReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [adminId, setAdminId] = useState("");

  const API_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'}/api/admin`;

  useEffect(() => {
    // Get admin ID from localStorage (set during login)
    const storedAdminId = localStorage.getItem("userId");
    if (storedAdminId) {
      setAdminId(storedAdminId);
    }
  }, []);

  useEffect(() => {
    if (adminId && activeTab === "dashboard") {
      fetchStats();
    } else if (adminId && activeTab === "users") {
      fetchUsers();
    } else if (adminId && activeTab === "progress") {
      fetchProgress();
    } else if (adminId && activeTab === "reports") {
      fetchPlatformReport();
    }
  }, [activeTab, adminId]);

  const fetchStats = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(`${API_URL}/users/stats`, {
        headers: { "x-admin-id": adminId },
      });
      setStats(response.data.stats);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch statistics");
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(`${API_URL}/users`, {
        headers: { "x-admin-id": adminId },
      });
      setUsers(response.data.users);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const fetchProgress = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(`${API_URL}/progress`, {
        headers: { "x-admin-id": adminId },
      });
      setProgress(response.data.progress);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch progress");
    } finally {
      setLoading(false);
    }
  };

  const fetchUserDetails = async (userId) => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(`${API_URL}/users/${userId}`, {
        headers: { "x-admin-id": adminId },
      });
      setSelectedUser(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch user details");
    } finally {
      setLoading(false);
    }
  };

  const toggleUserStatus = async (userId) => {
    try {
      const response = await axios.patch(
        `${API_URL}/users/${userId}/toggle-status`,
        {},
        {
          headers: { "x-admin-id": adminId },
        }
      );
      alert(response.data.message);
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to toggle user status");
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }
    try {
      const response = await axios.delete(`${API_URL}/users/${userId}`, {
        headers: { "x-admin-id": adminId },
      });
      alert(response.data.message);
      fetchUsers();
      setSelectedUser(null);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete user");
    }
  };

  const generateUserReport = async (userId) => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(`${API_URL}/reports/user/${userId}`, {
        headers: { "x-admin-id": adminId },
      });
      setUserReport(response.data.report);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate report");
    } finally {
      setLoading(false);
    }
  };

  const fetchPlatformReport = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(`${API_URL}/reports/platform`, {
        headers: { "x-admin-id": adminId },
      });
      setPlatformReport(response.data.report);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch platform report");
    } finally {
      setLoading(false);
    }
  };

  const renderDashboard = () => (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>
      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p className="stat-number">{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Active Users</h3>
            <p className="stat-number">{stats.activeUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Inactive Users</h3>
            <p className="stat-number">{stats.inactiveUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Admin Users</h3>
            <p className="stat-number">{stats.adminUsers}</p>
          </div>
        </div>
      )}
      {stats && stats.recentUsers && (
        <div className="recent-users">
          <h3>Recent Users</h3>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentUsers.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <span className={user.isActive ? "status-active" : "status-inactive"}>
                      {user.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderUsers = () => (
    <div className="users-management">
      <h2>User Management</h2>
      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <span className={user.isActive ? "status-active" : "status-inactive"}>
                    {user.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                  <button onClick={() => fetchUserDetails(user._id)}>View</button>
                  <button onClick={() => toggleUserStatus(user._id)}>
                    {user.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button onClick={() => deleteUser(user._id)} className="delete-btn">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedUser && (
        <div className="user-details-modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setSelectedUser(null)}>
              ×
            </button>
            <h3>User Details</h3>
            <div className="user-info">
              <p><strong>Name:</strong> {selectedUser.user.name}</p>
              <p><strong>Email:</strong> {selectedUser.user.email}</p>
              <p><strong>Role:</strong> {selectedUser.user.role}</p>
              <p><strong>Status:</strong> {selectedUser.user.isActive ? "Active" : "Inactive"}</p>
              <p><strong>Date of Birth:</strong> {selectedUser.user.dob ? new Date(selectedUser.user.dob).toLocaleDateString() : "N/A"}</p>
            </div>

            <h4>Platform Statistics</h4>
            <div className="platform-stats">
              <div className="platform">
                <h5>LeetCode</h5>
                <p>Username: {selectedUser.user.platforms.leetcode.username || "N/A"}</p>
                <p>Solved: {selectedUser.user.platforms.leetcode.solved}</p>
                <p>Easy: {selectedUser.user.platforms.leetcode.easy} | Medium: {selectedUser.user.platforms.leetcode.medium} | Hard: {selectedUser.user.platforms.leetcode.hard}</p>
              </div>
              <div className="platform">
                <h5>GeeksforGeeks</h5>
                <p>Username: {selectedUser.user.platforms.gfg.username || "N/A"}</p>
                <p>Solved: {selectedUser.user.platforms.gfg.solved}</p>
              </div>
              <div className="platform">
                <h5>Codeforces</h5>
                <p>Username: {selectedUser.user.platforms.codeforces.username || "N/A"}</p>
                <p>Rating: {selectedUser.user.platforms.codeforces.rating}</p>
                <p>Max Rating: {selectedUser.user.platforms.codeforces.maxRating}</p>
              </div>
              <div className="platform">
                <h5>CodeChef</h5>
                <p>Username: {selectedUser.user.platforms.codechef.username || "N/A"}</p>
                <p>Rating: {selectedUser.user.platforms.codechef.rating}</p>
                <p>Stars: {selectedUser.user.platforms.codechef.stars}</p>
              </div>
            </div>

            <button onClick={() => generateUserReport(selectedUser.user._id)} className="report-btn">
              Generate Report
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderProgress = () => (
    <div className="progress-management">
      <h2>User Progress Tracking</h2>
      <div className="progress-table">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Platform</th>
              <th>Activity</th>
              <th>Problems Solved</th>
              <th>Difficulty</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {progress.map((record) => (
              <tr key={record._id}>
                <td>{record.userId?.name || "Unknown"}</td>
                <td>{record.platform}</td>
                <td>{record.activity}</td>
                <td>{record.problemsSolved}</td>
                <td>{record.difficulty || "N/A"}</td>
                <td>{new Date(record.date).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="reports">
      <h2>Reports & Analytics</h2>
      
      {userReport && (
        <div className="user-report">
          <h3>User Report: {userReport.user.name}</h3>
          <div className="report-summary">
            <p><strong>Total Problems Solved:</strong> {userReport.summary.totalProblems}</p>
            <p><strong>Total Activities:</strong> {userReport.summary.totalActivities}</p>
            <p><strong>Period:</strong> {userReport.period.start} to {userReport.period.end}</p>
          </div>
          
          <h4>Platform Breakdown</h4>
          <div className="platform-breakdown">
            {Object.entries(userReport.summary.platformStats).map(([platform, stats]) => (
              <div key={platform} className="platform-stat">
                <h5>{platform.toUpperCase()}</h5>
                <p>Total: {stats.total}</p>
                <p>Easy: {stats.easy} | Medium: {stats.medium} | Hard: {stats.hard}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {platformReport && (
        <div className="platform-report">
          <h3>Platform Overview Report</h3>
          <p><strong>Total Active Users:</strong> {platformReport.totalActiveUsers}</p>
          
          <div className="platform-summary">
            <div className="platform-card">
              <h4>LeetCode</h4>
              <p>Active Users: {platformReport.platformSummary.leetcode.users}</p>
              <p>Total Solved: {platformReport.platformSummary.leetcode.totalSolved}</p>
              <p>Average: {platformReport.platformSummary.leetcode.avgSolved.toFixed(2)}</p>
            </div>
            
            <div className="platform-card">
              <h4>GeeksforGeeks</h4>
              <p>Active Users: {platformReport.platformSummary.gfg.users}</p>
              <p>Total Solved: {platformReport.platformSummary.gfg.totalSolved}</p>
              <p>Average: {platformReport.platformSummary.gfg.avgSolved.toFixed(2)}</p>
            </div>
            
            <div className="platform-card">
              <h4>Codeforces</h4>
              <p>Active Users: {platformReport.platformSummary.codeforces.users}</p>
              <p>Average Rating: {platformReport.platformSummary.codeforces.avgRating.toFixed(2)}</p>
            </div>
            
            <div className="platform-card">
              <h4>CodeChef</h4>
              <p>Active Users: {platformReport.platformSummary.codechef.users}</p>
              <p>Average Rating: {platformReport.platformSummary.codechef.avgRating.toFixed(2)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (!adminId) {
    return (
      <div className="admin-panel">
        <div className="error-message">
          <h2>Access Denied</h2>
          <p>Please log in as an administrator to access this panel.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Admin Panel</h1>
      </div>

      <div className="admin-tabs">
        <button
          className={activeTab === "dashboard" ? "active" : ""}
          onClick={() => setActiveTab("dashboard")}
        >
          Dashboard
        </button>
        <button
          className={activeTab === "users" ? "active" : ""}
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>
        <button
          className={activeTab === "progress" ? "active" : ""}
          onClick={() => setActiveTab("progress")}
        >
          Progress
        </button>
        <button
          className={activeTab === "reports" ? "active" : ""}
          onClick={() => setActiveTab("reports")}
        >
          Reports
        </button>
      </div>

      <div className="admin-content">
        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error-message">{error}</div>}
        
        {!loading && !error && (
          <>
            {activeTab === "dashboard" && renderDashboard()}
            {activeTab === "users" && renderUsers()}
            {activeTab === "progress" && renderProgress()}
            {activeTab === "reports" && renderReports()}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
