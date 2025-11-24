const express = require("express");
const router = express.Router();

const { updatePlatform, getLeetcodeStats, getLeetcodeCalendar } = require("../controllers/platformController");

// Update leetcode/gfg/codeforces/codechef stats for a user
router.put("/:id", updatePlatform);

// Fetch LeetCode user statistics
router.get("/leetcode/stats/:username", getLeetcodeStats);

// Fetch LeetCode user calendar and badges
router.get("/leetcode/calendar/:username", getLeetcodeCalendar);

module.exports = router;
