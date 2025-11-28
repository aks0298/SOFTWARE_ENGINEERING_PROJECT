const express = require("express");
const router = express.Router();

const { 
  updatePlatform, 
  getLeetcodeStats, 
  getLeetcodeCalendar,
  getCodeforcesHeatmap,
  getCodeChefHeatmap
} = require("../controllers/platformController");

// Update leetcode/gfg/codeforces/codechef stats for a user
router.put("/:id", updatePlatform);

// Fetch LeetCode user statistics
router.get("/leetcode/stats/:username", getLeetcodeStats);

// Fetch LeetCode user calendar and badges
router.get("/leetcode/calendar/:username", getLeetcodeCalendar);

// Fetch Codeforces user heatmap
router.get("/codeforces/heatmap/:username", getCodeforcesHeatmap);

// Fetch CodeChef user heatmap
router.get("/codechef/heatmap/:username", getCodeChefHeatmap);

module.exports = router;
