const express = require("express");
const userController = require("../controllers/userController.js");
const upload = require("../middleware/uploadMiddleware.js");

const router = express.Router();

// Get user profile
router.get("/:userId", userController.getUserProfile);

// Update user profile (bio, education, personal details)
router.put("/:userId/profile", userController.updateUserProfile);

// Upload profile picture
router.post("/:userId/profile-picture", upload.single("profilePicture"), userController.uploadProfilePicture);

// Delete profile picture
router.delete("/:userId/profile-picture", userController.deleteProfilePicture);

// Update platform usernames
router.put("/:userId/platforms", userController.updatePlatformUsernames);

// Update platform stats
router.put("/:userId/platforms/stats", userController.updatePlatformStats);

// Get CodeChef profile (scrape)
router.get("/codechef/:username", userController.getCodeChefProfile);

// Get Codeforces profile (scrape)
router.get("/codeforces/:username", userController.getCodeforcesProfile);

module.exports = router;
