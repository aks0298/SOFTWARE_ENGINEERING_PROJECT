import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import {
  MdOutlineEmail,
  MdOutlineLocationOn,
  MdOutlineSchool,
  MdEdit,
  MdSave,
  MdClose,
} from "react-icons/md";
import { HiOutlinePuzzle } from "react-icons/hi";
import { RiTrophyLine } from "react-icons/ri";
import Heatmap from "./Heatmap";

function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

export default function Profile() {
  const { isAuthenticated, user } = useAuth();
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [platformForm, setPlatformForm] = useState({});
  const [leetcodeStats, setLeetcodeStats] = useState(null);
  const [leetcodeCalendar, setLeetcodeCalendar] = useState(null);
  const [fetchingLeetcode, setFetchingLeetcode] = useState(false);
  const [codechefStats, setCodechefStats] = useState(null);
  const [fetchingCodechef, setFetchingCodechef] = useState(false);
  const [codeforcesStats, setCodeforcesStats] = useState(null);
  const [fetchingCodeforces, setFetchingCodeforces] = useState(false);

  // Profile picture upload states
  const [uploadingPicture, setUploadingPicture] = useState(false);
  const [showImageOptions, setShowImageOptions] = useState(false);

  // Individual platform edit states
  const [editingLeetcode, setEditingLeetcode] = useState(false);
  const [editingCodeforces, setEditingCodeforces] = useState(false);
  const [editingCodechef, setEditingCodechef] = useState(false);

  // Heatmap states
  const [leetcodeHeatmap, setLeetcodeHeatmap] = useState(null);
  const [codeforcesHeatmap, setCodeforcesHeatmap] = useState(null);
  const [codechefHeatmap, setCodechefHeatmap] = useState(null);

  // Fetch user profile data
  useEffect(() => {
    if (isAuthenticated && user?.id) {
      fetchUserProfile();
    }
  }, [isAuthenticated, user]);

  // Fetch LeetCode data when username is available
  useEffect(() => {
    if (profileData?.platforms?.leetcode?.username) {
      fetchLeetcodeData(profileData.platforms.leetcode.username);
    }
  }, [profileData?.platforms?.leetcode?.username]);

  // Fetch CodeChef data when username is available
  useEffect(() => {
    if (profileData?.platforms?.codechef?.username) {
      fetchCodechefData(profileData.platforms.codechef.username);
    }
  }, [profileData?.platforms?.codechef?.username]);

  // Fetch Codeforces data when username is available
  useEffect(() => {
    if (profileData?.platforms?.codeforces?.username) {
      fetchCodeforcesData(profileData.platforms.codeforces.username);
    }
  }, [profileData?.platforms?.codeforces?.username]);

  // Fetch heatmaps separately to ensure they load
  useEffect(() => {
    if (profileData?.platforms?.codeforces?.username && !codeforcesHeatmap) {
      fetchCodeforcesHeatmap(profileData.platforms.codeforces.username);
    }
  }, [profileData?.platforms?.codeforces?.username]);

  useEffect(() => {
    if (profileData?.platforms?.codechef?.username && !codechefHeatmap) {
      fetchCodechefHeatmap(profileData.platforms.codechef.username);
    }
  }, [profileData?.platforms?.codechef?.username]);

  const fetchUserProfile = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/user/${user.id}`);
      const data = await response.json();

      if (data.success) {
        setProfileData(data.user);
        setEditForm({
          name: data.user.name || "",
          bio: data.user.bio || "",
          country: data.user.country || "",
          college: data.user.college || "",
          degree: data.user.degree || "",
          branch: data.user.branch || "",
          yearOfGraduation: data.user.yearOfGraduation || "",
        });
        setPlatformForm({
          leetcode: data.user.platforms?.leetcode?.username || "",
          codeforces: data.user.platforms?.codeforces?.username || "",
          codechef: data.user.platforms?.codechef?.username || "",
        });
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLeetcodeData = async (username) => {
    if (!username) return;

    setFetchingLeetcode(true);
    try {
      // Fetch question count statistics from backend proxy
      const statsResponse = await fetch(
        `${API_BASE_URL}/api/platforms/leetcode/stats/${username}`
      );
      const statsData = await statsResponse.json();

      // Fetch calendar data from backend proxy
      const calendarResponse = await fetch(
        `${API_BASE_URL}/api/platforms/leetcode/calendar/${username}`
      );
      const calendarData = await calendarResponse.json();

      if (statsData.success && statsData.data?.matchedUser) {
        setLeetcodeStats(statsData.data);

        // Update database with stats including global rank
        const globalRank = statsData.data.matchedUser?.profile?.ranking || "";
        let solved = 0,
          easy = 0,
          medium = 0,
          hard = 0;

        if (statsData.data.matchedUser?.submitStats?.acSubmissionNum) {
          statsData.data.matchedUser.submitStats.acSubmissionNum.forEach(
            (item) => {
              if (item.difficulty === "Easy") easy = item.count;
              if (item.difficulty === "Medium") medium = item.count;
              if (item.difficulty === "Hard") hard = item.count;
              if (item.difficulty === "All") solved = item.count;
            }
          );
        }

        // Update platform stats in database
        await fetch(
          `${API_BASE_URL}/api/user/${user.id}/platforms/stats`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              platform: "leetcode",
              stats: { solved, easy, medium, hard, globalRank },
            }),
          }
        );

        // Refresh profile to get updated data
        await fetchUserProfile();
      }

      if (calendarData.success && calendarData.data?.matchedUser) {
        setLeetcodeCalendar(calendarData.data.matchedUser.userCalendar);

        // Process submission calendar for heatmap
        const submissionCalendar =
          calendarData.data.matchedUser.userCalendar?.submissionCalendar;
        if (submissionCalendar) {
          // Convert the submission calendar string to object
          const heatmapData = {};
          try {
            const calendarObj = JSON.parse(submissionCalendar);
            Object.keys(calendarObj).forEach((timestamp) => {
              const date = new Date(parseInt(timestamp) * 1000);
              const dateStr = date.toISOString().split("T")[0];
              heatmapData[dateStr] = calendarObj[timestamp];
            });
            setLeetcodeHeatmap(heatmapData);
          } catch (e) {
            console.error("Error parsing LeetCode submission calendar:", e);
          }
        }
      }
    } catch (error) {
      console.error("Error fetching LeetCode data:", error);
    } finally {
      setFetchingLeetcode(false);
    }
  };

  const fetchCodechefData = async (username) => {
    if (!username) return;

    setFetchingCodechef(true);
    try {
      // Fetch CodeChef profile from backend scraper
      const response = await fetch(
        `${API_BASE_URL}/api/user/codechef/${username}?userId=${user.id}`
      );
      const data = await response.json();

      if (response.ok && data.success && data.data) {
        setCodechefStats(data.data);
        // Refresh profile to get updated data from database
        await fetchUserProfile();

        // Fetch heatmap data
        await fetchCodechefHeatmap(username);
      } else {
        console.error("Failed to fetch CodeChef data:", data.message);
        alert(
          data.message ||
            "Failed to fetch CodeChef profile. CodeChef may have limited public data access."
        );
      }
    } catch (error) {
      console.error("Error fetching CodeChef data:", error);
      alert(
        "Error fetching CodeChef profile. Please check your internet connection and try again."
      );
    } finally {
      setFetchingCodechef(false);
    }
  };

  const fetchCodeforcesData = async (username) => {
    if (!username) return;

    setFetchingCodeforces(true);
    try {
      // Fetch Codeforces profile from backend scraper
      const response = await fetch(
        `${API_BASE_URL}/api/user/codeforces/${username}?userId=${user.id}`
      );
      const data = await response.json();

      if (response.ok && data.success && data.data) {
        setCodeforcesStats(data.data);
        // Refresh profile to get updated data from database
        await fetchUserProfile();

        // Fetch heatmap data
        await fetchCodeforcesHeatmap(username);
      } else {
        console.error("Failed to fetch Codeforces data:", data.message);
        alert(
          data.message ||
            "Failed to fetch Codeforces profile. Please check the username."
        );
      }
    } catch (error) {
      console.error("Error fetching Codeforces data:", error);
      alert(
        "Error fetching Codeforces profile. Please check your internet connection and try again."
      );
    } finally {
      setFetchingCodeforces(false);
    }
  };

  const fetchCodeforcesHeatmap = async (username) => {
    if (!username) return;

    try {
      console.log("Fetching Codeforces heatmap for:", username);
      const response = await fetch(
        `${API_BASE_URL}/api/platforms/codeforces/heatmap/${username}`
      );
      const data = await response.json();

      console.log("Codeforces heatmap response:", data);

      if (response.ok && data.success && data.data) {
        console.log("Codeforces heatmap data:", data.data);
        setCodeforcesHeatmap(data.data.submissionCalendar);
      } else {
        console.warn("Could not fetch Codeforces heatmap:", data.message);
      }
    } catch (error) {
      console.error("Error fetching Codeforces heatmap:", error);
    }
  };

  const fetchCodechefHeatmap = async (username) => {
    if (!username) return;

    try {
      console.log("Fetching CodeChef heatmap for:", username);
      const response = await fetch(
        `${API_BASE_URL}/api/platforms/codechef/heatmap/${username}`
      );
      const data = await response.json();

      console.log("CodeChef heatmap response:", data);

      if (response.ok && data.success && data.data?.heatmap) {
        console.log("✅ Loaded CodeChef heatmap:", data.data.heatmap);

        // Convert array -> object format expected by Heatmap component
        const formatted = {};
        data.data.heatmap.forEach((day) => {
          formatted[day.date] = day.count;
        });

        setCodechefHeatmap(formatted);
      } else {
        console.warn("⚠️ CodeChef heatmap missing or invalid");
        setCodechefHeatmap(null);
      }
    } catch (error) {
      console.error("Error fetching CodeChef heatmap:", error);
      setCodechefHeatmap(null);
    }
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handlePlatformChange = (e) => {
    setPlatformForm({ ...platformForm, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = async () => {
    try {
      // Update profile details
      const profileResponse = await fetch(
        `${API_BASE_URL}/api/user/${user.id}/profile`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editForm),
        }
      );

      // Update platform usernames
      const platformResponse = await fetch(
        `${API_BASE_URL}/api/user/${user.id}/platforms`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(platformForm),
        }
      );

      if (profileResponse.ok && platformResponse.ok) {
        await fetchUserProfile();
        setIsEditing(false);
        alert("Profile updated successfully!");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile");
    }
  };

  const handleSavePlatform = async (platformName) => {
    try {
      // Update platform username
      const platformResponse = await fetch(
        `${API_BASE_URL}/api/user/${user.id}/platforms`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ [platformName]: platformForm[platformName] }),
        }
      );

      if (platformResponse.ok) {
        await fetchUserProfile();
        return true;
      }
      return false;
    } catch (error) {
      console.error(`Error updating ${platformName} platform:`, error);
      alert(`Failed to update ${platformName} username`);
      return false;
    }
  };

  const handleUploadProfilePicture = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a valid image file (JPEG, JPG, PNG, GIF, or WEBP)");
      return;
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      alert("File size must be less than 5MB");
      return;
    }

    setUploadingPicture(true);
    const formData = new FormData();
    formData.append("profilePicture", file);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/user/${user.id}/profile-picture`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        await fetchUserProfile();
        setShowImageOptions(false);
        alert("Profile picture updated successfully!");
      } else {
        alert(data.message || "Failed to upload profile picture");
      }
    } catch (error) {
      console.error("Error uploading profile picture:", error);
      alert("Error uploading profile picture. Please try again.");
    } finally {
      setUploadingPicture(false);
    }
  };

  const handleDeleteProfilePicture = async () => {
    if (!confirm("Are you sure you want to delete your profile picture?")) {
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/user/${user.id}/profile-picture`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok && data.success) {
        await fetchUserProfile();
        setShowImageOptions(false);
        alert("Profile picture deleted successfully!");
      } else {
        alert(data.message || "Failed to delete profile picture");
      }
    } catch (error) {
      console.error("Error deleting profile picture:", error);
      alert("Error deleting profile picture. Please try again.");
    }
  };

  // Show login message if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="profile-login-prompt">
        <div className="login-card">
          <div className="login-icon">🔒</div>
          <h2>Please Login</h2>
          <p>You need to be logged in to view your profile</p>
          <a href="/" className="login-btn">
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  // Show loading state
  if (loading) {
    return (
      <div className="profile-login-prompt">
        <div className="login-card">
          <div className="login-icon">⏳</div>
          <h2>Loading Profile...</h2>
        </div>
      </div>
    );
  }

  // Show profile data
  if (!profileData) return null;

  // Calculate stats from LeetCode API data if available
  let totalQuestions = 0;
  let leetcodeEasy = 0;
  let leetcodeMedium = 0;
  let leetcodeHard = 0;

  if (leetcodeStats?.matchedUser?.submitStats?.acSubmissionNum) {
    const submissions = leetcodeStats.matchedUser.submitStats.acSubmissionNum;
    submissions.forEach((item) => {
      if (item.difficulty === "Easy") leetcodeEasy = item.count;
      if (item.difficulty === "Medium") leetcodeMedium = item.count;
      if (item.difficulty === "Hard") leetcodeHard = item.count;
      if (item.difficulty === "All") totalQuestions = item.count;
    });
  } else {
    // Fallback to database values
    totalQuestions = profileData.platforms?.leetcode?.solved || 0;
    leetcodeEasy = profileData.platforms?.leetcode?.easy || 0;
    leetcodeMedium = profileData.platforms?.leetcode?.medium || 0;
    leetcodeHard = profileData.platforms?.leetcode?.hard || 0;
  }

  return (
    <div className="profile-root">
      <aside className="left-column">
        <div className="avatar" style={{ position: "relative" }}>
          <img
            src={
              profileData.profileImage
                ? `${API_BASE_URL}/${profileData.profileImage.replace(/\\/g, '/')}`
                : "https://via.placeholder.com/150"
            }
            alt={profileData.name || "User"}
            style={{ cursor: "pointer" }}
            onClick={() => setShowImageOptions(!showImageOptions)}
          />
          {showImageOptions && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: "50%",
                transform: "translateX(-50%)",
                marginTop: "8px",
                background: "#2b2b2b",
                border: "1px solid #e0e0e0",
                borderRadius: "12px",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
                zIndex: 1000,
                minWidth: "220px",
                overflow: "hidden",
              }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "14px 18px",
                  cursor: uploadingPicture ? "not-allowed" : "pointer",
                  borderBottom: "1px solid #e0e0e0",
                  color: uploadingPicture ? "#999" : "#1a1a1a",
                  fontSize: "14px",
                  fontWeight: "500",
                  transition: "background 0.2s",
                  backgroundColor: "transparent",
                }}
                onMouseEnter={(e) => {
                  if (!uploadingPicture) e.currentTarget.style.background = "#f5f5f5";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleUploadProfilePicture}
                  disabled={uploadingPicture}
                  style={{ display: "none" }}
                />
                <span style={{ fontSize: "18px" }}>📤</span>
                <span style={{ color: "white"}}>{uploadingPicture ? "Uploading..." : "Upload New Picture"}</span>
              </label>
              {profileData.profileImage && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "14px 18px",
                    cursor: "pointer",
                    color: "#d32f2f",
                    fontSize: "14px",
                    fontWeight: "500",
                    transition: "background 0.2s",
                    backgroundColor: "transparent",
                  }}
                  onClick={handleDeleteProfilePicture}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(211, 47, 47, 0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <span style={{ fontSize: "18px" }}>🗑️</span>
                  <span>Delete Picture</span>
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "14px 18px",
                  cursor: "pointer",
                  borderTop: "1px solid #e0e0e0",
                  color: "#666",
                  fontSize: "14px",
                  fontWeight: "500",
                  transition: "background 0.2s",
                  backgroundColor: "transparent",
                }}
                onClick={() => setShowImageOptions(false)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#f5f5f5";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <span style={{ fontSize: "18px" }}>✖️</span>
                <span style={{ color: "white"}}>Cancel</span>
              </div>
            </div>
          )}
        </div>
        <h2 className="name">{profileData.name || "No Name"}</h2>
        <div className="username">@{profileData.email?.split("@")[0]}</div>

        <div className="edit-btn-container">
          {!isEditing ? (
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              <MdEdit /> Edit Profile
            </button>
          ) : (
            <div className="edit-actions">
              <button className="save-btn" onClick={handleSaveProfile}>
                <MdSave /> Save
              </button>
              <button
                className="cancel-btn"
                onClick={() => setIsEditing(false)}
              >
                <MdClose /> Cancel
              </button>
            </div>
          )}
        </div>

        <div className="meta-list">
          <div className="meta-item">
            <MdOutlineEmail /> {profileData.email}
          </div>
          {isEditing ? (
            <div className="meta-item edit-field">
              <MdOutlineLocationOn />
              <input
                type="text"
                name="country"
                value={editForm.country}
                onChange={handleEditChange}
                placeholder="Country"
                className="inline-input"
              />
            </div>
          ) : (
            <div className="meta-item">
              <MdOutlineLocationOn /> {profileData.country || "Not set"}
            </div>
          )}
          {isEditing ? (
            <div className="meta-item edit-field">
              <MdOutlineSchool />
              <input
                type="text"
                name="college"
                value={editForm.college}
                onChange={handleEditChange}
                placeholder="College"
                className="inline-input"
              />
            </div>
          ) : (
            <div className="meta-item">
              <MdOutlineSchool /> {profileData.college || "Not set"}
            </div>
          )}
        </div>

        <div className="about">
          <h4>About</h4>
          {isEditing ? (
            <textarea
              name="bio"
              value={editForm.bio}
              onChange={handleEditChange}
              placeholder="Write something about yourself..."
              rows="4"
              className="edit-textarea"
            />
          ) : (
            <p>{profileData.bio || "No bio available"}</p>
          )}
        </div>

        <div className="about">
          <h4>Problem Solving Stats</h4>
          <p>View coding platform statistics and achievements</p>
        </div>
      </aside>

      <main className="main-column">
        <header className="top-banner">
          <div className="banner-left">
            <HiOutlinePuzzle /> Showcase Your Problem-Solving Skills
          </div>
          <div className="banner-right">Connect</div>
        </header>

        <section className="card">
          <h3>Education Details</h3>
          {isEditing ? (
            <div className="education-form">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={editForm.name}
                  onChange={handleEditChange}
                  placeholder="Full Name"
                />
              </div>
              <div className="form-group">
                <label>Degree</label>
                <input
                  type="text"
                  name="degree"
                  value={editForm.degree}
                  onChange={handleEditChange}
                  placeholder="e.g., B.Tech, M.Tech"
                />
              </div>
              <div className="form-group">
                <label>Branch</label>
                <input
                  type="text"
                  name="branch"
                  value={editForm.branch}
                  onChange={handleEditChange}
                  placeholder="e.g., Computer Science"
                />
              </div>
              <div className="form-group">
                <label>Graduation Year</label>
                <input
                  type="number"
                  name="yearOfGraduation"
                  value={editForm.yearOfGraduation}
                  onChange={handleEditChange}
                  placeholder="e.g., 2024"
                />
              </div>
            </div>
          ) : (
            <div className="education-details">
              <div>
                <strong>Degree:</strong> {profileData.degree || "Not set"}
              </div>
              <div>
                <strong>Branch:</strong> {profileData.branch || "Not set"}
              </div>
              <div>
                <strong>College:</strong> {profileData.college || "Not set"}
              </div>
              <div>
                <strong>Graduation Year:</strong>{" "}
                {profileData.yearOfGraduation || "Not set"}
              </div>
            </div>
          )}
        </section>

        <section className="stats-row">
          <StatCard title="Total Questions Solved" value={totalQuestions} />
          <StatCard title="LeetCode Easy" value={leetcodeEasy} />
          <StatCard title="LeetCode Medium" value={leetcodeMedium} />
          <StatCard title="LeetCode Hard" value={leetcodeHard} />
        </section>

        <section className="card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <h3>Connected Platforms</h3>
          </div>
          <div className="platforms-grid">
            {/* LeetCode */}
            <div className="platform-card-new leetcode-card">
              <div className="platform-card-header">
                <div className="platform-icon-wrapper leetcode-bg">
                  <span className="platform-icon-text">LC</span>
                </div>
                <div className="platform-title-section">
                  <h4 className="platform-name">LeetCode</h4>
                  {editingLeetcode ? (
                    <input
                      type="text"
                      name="leetcode"
                      value={platformForm.leetcode}
                      onChange={handlePlatformChange}
                      placeholder="Enter LeetCode username"
                      className="platform-username-input"
                    />
                  ) : (
                    <div className="platform-username-display">
                      {profileData.platforms?.leetcode?.username ? (
                        <>@{profileData.platforms.leetcode.username}</>
                      ) : (
                        <span className="not-connected">Not connected</span>
                      )}
                    </div>
                  )}
                </div>
                <button
                  className={
                    editingLeetcode
                      ? "platform-action-btn-small save-btn-small"
                      : "platform-action-btn-small edit-btn-small"
                  }
                  onClick={async () => {
                    if (editingLeetcode) {
                      const saved = await handleSavePlatform("leetcode");
                      if (saved) {
                        setEditingLeetcode(false);
                        // Fetch LeetCode data after saving
                        if (platformForm.leetcode) {
                          fetchLeetcodeData(platformForm.leetcode);
                        }
                      }
                    } else {
                      setEditingLeetcode(true);
                    }
                  }}
                  title={editingLeetcode ? "Save" : "Edit"}
                >
                  {editingLeetcode ? (
                    <>
                      <MdSave size={14} />
                      <span>Save</span>
                    </>
                  ) : (
                    <>
                      <MdEdit size={14} />
                      <span>Edit</span>
                    </>
                  )}
                </button>
              </div>

              {profileData.platforms?.leetcode?.username &&
                !editingLeetcode && (
                  <>
                    <div className="platform-stats-grid">
                      {fetchingLeetcode ? (
                        <div className="loading-stats">
                          <div className="spinner"></div>
                          <span>Loading stats...</span>
                        </div>
                      ) : leetcodeStats ? (
                        <>
                          <div className="stat-item primary-stat">
                            <div className="stat-value">{totalQuestions}</div>
                            <div className="stat-label">Total Solved</div>
                          </div>
                          <div className="stat-item easy-stat">
                            <div className="stat-value">{leetcodeEasy}</div>
                            <div className="stat-label">Easy</div>
                          </div>
                          <div className="stat-item medium-stat">
                            <div className="stat-value">{leetcodeMedium}</div>
                            <div className="stat-label">Medium</div>
                          </div>
                          <div className="stat-item hard-stat">
                            <div className="stat-value">{leetcodeHard}</div>
                            <div className="stat-label">Hard</div>
                          </div>
                          {leetcodeStats.matchedUser?.profile?.ranking && (
                            <div className="stat-item rank-stat">
                              <div className="stat-value">
                                #
                                {leetcodeStats.matchedUser.profile.ranking.toLocaleString()}
                              </div>
                              <div className="stat-label">Global Rank</div>
                            </div>
                          )}
                          {leetcodeCalendar && (
                            <>
                              <div className="stat-item streak-stat">
                                <div className="stat-value">
                                  {leetcodeCalendar.streak}
                                </div>
                                <div className="stat-label">Day Streak</div>
                              </div>
                              <div className="stat-item active-stat">
                                <div className="stat-value">
                                  {leetcodeCalendar.totalActiveDays}
                                </div>
                                <div className="stat-label">Active Days</div>
                              </div>
                            </>
                          )}
                        </>
                      ) : (
                        <>
                          <div className="stat-item primary-stat">
                            <div className="stat-value">
                              {profileData.platforms.leetcode.solved || 0}
                            </div>
                            <div className="stat-label">Total Solved</div>
                          </div>
                          <div className="stat-item easy-stat">
                            <div className="stat-value">
                              {profileData.platforms.leetcode.easy || 0}
                            </div>
                            <div className="stat-label">Easy</div>
                          </div>
                          <div className="stat-item medium-stat">
                            <div className="stat-value">
                              {profileData.platforms.leetcode.medium || 0}
                            </div>
                            <div className="stat-label">Medium</div>
                          </div>
                          <div className="stat-item hard-stat">
                            <div className="stat-value">
                              {profileData.platforms.leetcode.hard || 0}
                            </div>
                            <div className="stat-label">Hard</div>
                          </div>
                        </>
                      )}
                    </div>
                    <button
                      className="refresh-btn"
                      onClick={() =>
                        fetchLeetcodeData(
                          profileData.platforms.leetcode.username
                        )
                      }
                      disabled={fetchingLeetcode}
                    >
                      <span>🔄</span>{" "}
                      {fetchingLeetcode ? "Refreshing..." : "Refresh Stats"}
                    </button>
                  </>
                )}
            </div>

            {/* Codeforces */}
            <div className="platform-card-new codeforces-card">
              <div className="platform-card-header">
                <div className="platform-icon-wrapper codeforces-bg">
                  <span className="platform-icon-text">CF</span>
                </div>
                <div className="platform-title-section">
                  <h4 className="platform-name">Codeforces</h4>
                  {editingCodeforces ? (
                    <input
                      type="text"
                      name="codeforces"
                      value={platformForm.codeforces}
                      onChange={handlePlatformChange}
                      placeholder="Enter Codeforces username"
                      className="platform-username-input"
                    />
                  ) : (
                    <div className="platform-username-display">
                      {profileData.platforms?.codeforces?.username ? (
                        <>@{profileData.platforms.codeforces.username}</>
                      ) : (
                        <span className="not-connected">Not connected</span>
                      )}
                    </div>
                  )}
                </div>
                <button
                  className={
                    editingCodeforces
                      ? "platform-action-btn-small save-btn-small"
                      : "platform-action-btn-small edit-btn-small"
                  }
                  onClick={async () => {
                    if (editingCodeforces) {
                      const saved = await handleSavePlatform("codeforces");
                      if (saved) {
                        setEditingCodeforces(false);
                        // Fetch Codeforces data after saving
                        if (platformForm.codeforces) {
                          fetchCodeforcesData(platformForm.codeforces);
                        }
                      }
                    } else {
                      setEditingCodeforces(true);
                    }
                  }}
                  title={editingCodeforces ? "Save" : "Edit"}
                >
                  {editingCodeforces ? (
                    <>
                      <MdSave size={14} />
                      <span>Save</span>
                    </>
                  ) : (
                    <>
                      <MdEdit size={14} />
                      <span>Edit</span>
                    </>
                  )}
                </button>
              </div>

              {profileData.platforms?.codeforces?.username &&
                !editingCodeforces && (
                  <>
                    <div className="platform-stats-grid">
                      {fetchingCodeforces ? (
                        <div className="loading-stats">
                          <div className="spinner"></div>
                          <span>Loading stats...</span>
                        </div>
                      ) : (
                        <>
                          {profileData.platforms.codeforces.rating && (
                            <div className="stat-item primary-stat">
                              <div className="stat-value">
                                {profileData.platforms.codeforces.rating}
                              </div>
                              <div className="stat-label">Rating</div>
                            </div>
                          )}
                          {profileData.platforms.codeforces.maxRating && (
                            <div className="stat-item max-stat">
                              <div className="stat-value">
                                {profileData.platforms.codeforces.maxRating}
                              </div>
                              <div className="stat-label">Max Rating</div>
                            </div>
                          )}
                          {profileData.platforms.codeforces.globalRank && (
                            <div className="stat-item rank-stat">
                              <div className="stat-value">
                                #
                                {profileData.platforms.codeforces.globalRank.toLocaleString()}
                              </div>
                              <div className="stat-label">Global Rank</div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                    <button
                      className="refresh-btn codeforces-btn"
                      onClick={() =>
                        fetchCodeforcesData(
                          profileData.platforms.codeforces.username
                        )
                      }
                      disabled={fetchingCodeforces}
                    >
                      <span>🔄</span>{" "}
                      {fetchingCodeforces ? "Refreshing..." : "Refresh Stats"}
                    </button>
                  </>
                )}
            </div>

            {/* CodeChef */}
            <div className="platform-card-new codechef-card">
              <div className="platform-card-header">
                <div className="platform-icon-wrapper codechef-bg">
                  <span className="platform-icon-text">CC</span>
                </div>
                <div className="platform-title-section">
                  <h4 className="platform-name">CodeChef</h4>
                  {editingCodechef ? (
                    <input
                      type="text"
                      name="codechef"
                      value={platformForm.codechef}
                      onChange={handlePlatformChange}
                      placeholder="Enter CodeChef username"
                      className="platform-username-input"
                    />
                  ) : (
                    <div className="platform-username-display">
                      {profileData.platforms?.codechef?.username ? (
                        <>@{profileData.platforms.codechef.username}</>
                      ) : (
                        <span className="not-connected">Not connected</span>
                      )}
                    </div>
                  )}
                </div>
                <button
                  className={
                    editingCodechef
                      ? "platform-action-btn-small save-btn-small"
                      : "platform-action-btn-small edit-btn-small"
                  }
                  onClick={async () => {
                    if (editingCodechef) {
                      const saved = await handleSavePlatform("codechef");
                      if (saved) {
                        setEditingCodechef(false);
                        // Fetch CodeChef data after saving
                        if (platformForm.codechef) {
                          fetchCodechefData(platformForm.codechef);
                        }
                      }
                    } else {
                      setEditingCodechef(true);
                    }
                  }}
                  title={editingCodechef ? "Save" : "Edit"}
                >
                  {editingCodechef ? (
                    <>
                      <MdSave size={14} />
                      <span>Save</span>
                    </>
                  ) : (
                    <>
                      <MdEdit size={14} />
                      <span>Edit</span>
                    </>
                  )}
                </button>
              </div>

              {profileData.platforms?.codechef?.username &&
                !editingCodechef && (
                  <>
                    <div className="platform-stats-grid">
                      {fetchingCodechef ? (
                        <div className="loading-stats">
                          <div className="spinner"></div>
                          <span>Loading stats...</span>
                        </div>
                      ) : (
                        <>
                          {profileData.platforms.codechef.rating && (
                            <div className="stat-item primary-stat">
                              <div className="stat-value">
                                {profileData.platforms.codechef.rating}
                              </div>
                              <div className="stat-label">Rating</div>
                            </div>
                          )}
                          {profileData.platforms.codechef.stars && (
                            <div className="stat-item stars-stat">
                              <div className="stat-value">
                                {profileData.platforms.codechef.stars}⭐
                              </div>
                              <div className="stat-label">Stars</div>
                            </div>
                          )}
                          {profileData.platforms.codechef.globalRank && (
                            <div className="stat-item rank-stat">
                              <div className="stat-value">
                                #
                                {profileData.platforms.codechef.globalRank.toLocaleString()}
                              </div>
                              <div className="stat-label">Global Rank</div>
                            </div>
                          )}
                          {profileData.platforms.codechef.countryRank && (
                            <div className="stat-item country-stat">
                              <div className="stat-value">
                                #
                                {profileData.platforms.codechef.countryRank.toLocaleString()}
                              </div>
                              <div className="stat-label">Country Rank</div>
                            </div>
                          )}
                          {profileData.platforms.codechef.problemsSolved && (
                            <div className="stat-item problems-stat">
                              <div className="stat-value">
                                {profileData.platforms.codechef.problemsSolved}
                              </div>
                              <div className="stat-label">Problems Solved</div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                    <button
                      className="refresh-btn codechef-btn"
                      onClick={() =>
                        fetchCodechefData(
                          profileData.platforms.codechef.username
                        )
                      }
                      disabled={fetchingCodechef}
                    >
                      <span>🔄</span>{" "}
                      {fetchingCodechef ? "Refreshing..." : "Refresh Stats"}
                    </button>
                  </>
                )}
            </div>
          </div>
        </section>

        <section className="card">
          <h3>Awards & Achievements</h3>
          {leetcodeCalendar?.dccBadges &&
          leetcodeCalendar.dccBadges.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
                gap: "16px",
                padding: "20px 0",
              }}
            >
              {leetcodeCalendar.dccBadges.map((badge, index) => (
                <div key={index} style={{ textAlign: "center" }}>
                  <img
                    src={badge.badge.icon}
                    alt={badge.badge.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      marginBottom: "8px",
                    }}
                  />
                  <div style={{ fontSize: "12px", color: "#666" }}>
                    {badge.badge.name}
                  </div>
                  <div
                    style={{
                      fontSize: "10px",
                      color: "#999",
                      marginTop: "4px",
                    }}
                  >
                    {new Date(badge.timestamp * 1000).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{ textAlign: "center", padding: "40px 0", color: "#666" }}
            >
              <RiTrophyLine
                style={{
                  fontSize: "48px",
                  marginBottom: "16px",
                  color: "#ffd700",
                }}
              />
              <div>0</div>
              <div style={{ marginTop: "8px" }}>
                {fetchingLeetcode ? "Loading badges..." : "No Badge found"}
              </div>
            </div>
          )}
        </section>

        {/* Heatmaps Section */}
        <section className="card">
          <h3>Coding Activity Heatmaps</h3>

          {/* LeetCode Heatmap */}
          {profileData?.platforms?.leetcode?.username && (
            <>
              {leetcodeHeatmap && Object.keys(leetcodeHeatmap).length > 0 ? (
                <Heatmap data={leetcodeHeatmap} platform="LeetCode" />
              ) : fetchingLeetcode ? (
                <div
                  style={{
                    padding: "40px",
                    textAlign: "center",
                    color: "var(--muted)",
                  }}
                >
                  <div
                    className="spinner"
                    style={{ margin: "0 auto 16px" }}
                  ></div>
                  <div>Loading LeetCode heatmap...</div>
                </div>
              ) : null}
            </>
          )}

          {/* Codeforces Heatmap */}
          {profileData?.platforms?.codeforces?.username && (
            <>
              {codeforcesHeatmap &&
              Object.keys(codeforcesHeatmap).length > 0 ? (
                <Heatmap data={codeforcesHeatmap} platform="Codeforces" />
              ) : fetchingCodeforces ? (
                <div
                  style={{
                    padding: "40px",
                    textAlign: "center",
                    color: "var(--muted)",
                  }}
                >
                  <div
                    className="spinner"
                    style={{ margin: "0 auto 16px" }}
                  ></div>
                  <div>Loading Codeforces heatmap...</div>
                </div>
              ) : (
                <div
                  style={{
                    padding: "20px",
                    marginTop: "16px",
                    background: "rgba(255,193,7,0.1)",
                    border: "1px solid rgba(255,193,7,0.3)",
                    borderRadius: "12px",
                    color: "var(--text)",
                  }}
                >
                  <strong>ℹ️ Codeforces Heatmap:</strong>
                  <p
                    style={{
                      marginTop: "8px",
                      marginBottom: "0",
                      fontSize: "14px",
                      color: "var(--muted)",
                    }}
                  >
                    Click the "Refresh Stats" button to load your Codeforces
                    activity heatmap.
                  </p>
                </div>
              )}
            </>
          )}

          {/* CodeChef Heatmap */}
          {profileData?.platforms?.codechef?.username && (
            <>
              {codechefHeatmap && Object.keys(codechefHeatmap).length > 0 ? (
                <Heatmap data={codechefHeatmap} platform="CodeChef" />
              ) : fetchingCodechef ? (
                <div
                  style={{
                    padding: "40px",
                    textAlign: "center",
                    color: "var(--muted)",
                  }}
                >
                  <div
                    className="spinner"
                    style={{ margin: "0 auto 16px" }}
                  ></div>
                  <div>Loading CodeChef heatmap...</div>
                </div>
              ) : codechefHeatmap !== null ? (
                <div
                  style={{
                    padding: "20px",
                    marginTop: "16px",
                    background: "rgba(255,87,34,0.1)",
                    border: "1px solid rgba(255,87,34,0.3)",
                    borderRadius: "12px",
                    color: "var(--text)",
                  }}
                >
                  <strong>⚠️ CodeChef Heatmap Unavailable:</strong>
                  <p
                    style={{
                      marginTop: "8px",
                      marginBottom: "0",
                      fontSize: "14px",
                      color: "var(--muted)",
                    }}
                  >
                    CodeChef does not provide public API access to submission
                    history. The heatmap data cannot be displayed. You can view
                    your activity directly on{" "}
                    <a
                      href={`https://www.codechef.com/users/${profileData.platforms.codechef.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#6366f1", textDecoration: "underline" }}
                    >
                      your CodeChef profile
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <div
                  style={{
                    padding: "20px",
                    marginTop: "16px",
                    background: "rgba(255,193,7,0.1)",
                    border: "1px solid rgba(255,193,7,0.3)",
                    borderRadius: "12px",
                    color: "var(--text)",
                  }}
                >
                  <strong>ℹ️ CodeChef Heatmap:</strong>
                  <p
                    style={{
                      marginTop: "8px",
                      marginBottom: "0",
                      fontSize: "14px",
                      color: "var(--muted)",
                    }}
                  >
                    Click the "Refresh Stats" button to load your CodeChef
                    activity data.
                  </p>
                </div>
              )}
            </>
          )}

          {!profileData?.platforms?.leetcode?.username &&
            !profileData?.platforms?.codeforces?.username &&
            !profileData?.platforms?.codechef?.username && (
              <div
                style={{
                  textAlign: "center",
                  padding: "40px 0",
                  color: "var(--muted)",
                }}
              >
                <HiOutlinePuzzle
                  style={{
                    fontSize: "48px",
                    marginBottom: "16px",
                    color: "#6366f1",
                  }}
                />
                <div>No platforms connected</div>
                <div style={{ marginTop: "8px", fontSize: "14px" }}>
                  Connect your coding platforms above to see your activity
                  heatmaps
                </div>
              </div>
            )}
        </section>
      </main>
    </div>
  );
}
