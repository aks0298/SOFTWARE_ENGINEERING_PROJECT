const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { isAdmin } = require("../middleware/adminMiddleware");

// User management routes
router.get("/users", isAdmin, adminController.getAllUsers);
router.get("/users/stats", isAdmin, adminController.getUserStats);
router.get("/users/:id", isAdmin, adminController.getUserById);
router.put("/users/:id", isAdmin, adminController.updateUser);
router.delete("/users/:id", isAdmin, adminController.deleteUser);
router.patch("/users/:id/toggle-status", isAdmin, adminController.toggleUserStatus);

// Progress management routes
router.get("/progress", isAdmin, adminController.getAllProgress);

// Reports routes
router.get("/reports/user/:userId", isAdmin, adminController.generateUserReport);
router.get("/reports/platform", isAdmin, adminController.generatePlatformReport);

module.exports = router;
