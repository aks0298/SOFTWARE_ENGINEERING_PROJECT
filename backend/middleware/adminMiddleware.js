const User = require("../models/User");

// Middleware to check if user is admin
exports.isAdmin = async (req, res, next) => {
  try {
    const userId = req.body.adminId || req.query.adminId || req.headers["x-admin-id"];
    
    if (!userId) {
      return res.status(401).json({ 
        success: false, 
        message: "Admin authentication required" 
      });
    }

    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({ 
        success: false, 
        message: "Access denied. Admin privileges required." 
      });
    }

    if (!user.isActive) {
      return res.status(403).json({ 
        success: false, 
        message: "Account is inactive" 
      });
    }

    req.admin = user;
    next();
  } catch (err) {
    res.status(500).json({ 
      success: false, 
      message: "Authentication error", 
      error: err.message 
    });
  }
};

// Middleware to check if user is active
exports.isActive = async (req, res, next) => {
  try {
    const userId = req.body.userId || req.params.userId || req.query.userId;
    
    if (!userId) {
      return res.status(400).json({ 
        success: false, 
        message: "User ID required" 
      });
    }

    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    if (!user.isActive) {
      return res.status(403).json({ 
        success: false, 
        message: "Account is inactive. Please contact administrator." 
      });
    }

    next();
  } catch (err) {
    res.status(500).json({ 
      success: false, 
      message: "Error checking user status", 
      error: err.message 
    });
  }
};
