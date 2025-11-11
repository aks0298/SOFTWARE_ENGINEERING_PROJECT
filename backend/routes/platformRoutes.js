const express = require("express");
const router = express.Router();

const { updatePlatform } = require("../controllers/platformController");

// Update leetcode/gfg/codeforces/codechef stats for a user
router.put("/:id", updatePlatform);

module.exports = router;
