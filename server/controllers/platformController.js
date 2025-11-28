const User = require("../models/User");
const { getCodeforcesSubmissions } = require("../scrapeCodeforces");
const { getCodeChefSubmissions } = require("../scrapeCodeChef");

// Update platform details for a user
const updatePlatform = async (req, res) => {
  try {
    const userId = req.params.id; 
    const { platform, data } = req.body;

    if (!platform) {
      return res.status(400).json({ message: "Platform name is required" });
    }

    // dynamic update based on platform
    const updateField = {};
    updateField[`platforms.${platform}`] = data;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateField },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Platform updated successfully",
      platforms: updatedUser.platforms
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Fetch LeetCode user statistics
const getLeetcodeStats = async (req, res) => {
  try {
    const { username } = req.params;

    if (!username) {
      return res.status(400).json({ message: "Username is required" });
    }

    const query = `
      query userSessionProgress($username: String!) {
        allQuestionsCount {
          difficulty
          count
        }
        matchedUser(username: $username) {
          profile {
            ranking
          }
          submitStats {
            acSubmissionNum {
              difficulty
              count
              submissions
            }
            totalSubmissionNum {
              difficulty
              count
              submissions
            }
          }
        }
      }
    `;

    const response = await fetch("https://leetcode.com/graphql/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: { username },
        operationName: "userSessionProgress"
      })
    });

    const data = await response.json();

    if (data.errors) {
      return res.status(400).json({ 
        message: "Failed to fetch LeetCode stats", 
        errors: data.errors 
      });
    }

    res.json({ success: true, data: data.data });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Fetch LeetCode user calendar and badges
const getLeetcodeCalendar = async (req, res) => {
  try {
    const { username } = req.params;
    const { year } = req.query;

    if (!username) {
      return res.status(400).json({ message: "Username is required" });
    }

    const query = `
      query userProfileCalendar($username: String!, $year: Int) {
        matchedUser(username: $username) {
          userCalendar(year: $year) {
            activeYears
            streak
            totalActiveDays
            dccBadges {
              timestamp
              badge {
                name
                icon
              }
            }
            submissionCalendar
          }
        }
      }
    `;

    const response = await fetch("https://leetcode.com/graphql/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: { username, year: year ? parseInt(year) : null },
        operationName: "userProfileCalendar"
      })
    });

    const data = await response.json();

    if (data.errors) {
      return res.status(400).json({ 
        message: "Failed to fetch LeetCode calendar", 
        errors: data.errors 
      });
    }

    res.json({ success: true, data: data.data });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Fetch Codeforces user submissions for heatmap
const getCodeforcesHeatmap = async (req, res) => {
  try {
    const { username } = req.params;

    if (!username) {
      return res.status(400).json({ message: "Username is required" });
    }

    const heatmapData = await getCodeforcesSubmissions(username);
    
    res.json({ success: true, data: heatmapData });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Fetch CodeChef user submissions for heatmap
const getCodeChefHeatmap = async (req, res) => {
  try {
    const { username } = req.params;

    if (!username) {
      return res.status(400).json({ message: "Username is required" });
    }

    const heatmapData = await getCodeChefSubmissions(username);
    
    res.json({ success: true, data: heatmapData });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = { 
  updatePlatform, 
  getLeetcodeStats, 
  getLeetcodeCalendar,
  getCodeforcesHeatmap,
  getCodeChefHeatmap
};
