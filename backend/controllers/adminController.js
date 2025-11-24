const User = require("../models/User");
const Progress = require("../models/Progress");

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get user by ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const progress = await Progress.find({ userId: req.params.id })
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      user,
      progress,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const { name, email, role, isActive, platforms } = req.body;
    
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (name) user.name = name;
    if (email) user.email = email;
    if (role) user.role = role;
    if (typeof isActive !== "undefined") user.isActive = isActive;
    if (platforms) user.platforms = { ...user.platforms, ...platforms };

    await user.save();

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    await User.findByIdAndDelete(req.params.id);
    await Progress.deleteMany({ userId: req.params.id });

    res.status(200).json({
      success: true,
      message: "User and associated progress deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Toggle user active status
exports.toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.status(200).json({
      success: true,
      message: `User ${user.isActive ? "activated" : "deactivated"} successfully`,
      isActive: user.isActive,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get user statistics
exports.getUserStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ isActive: true });
    const adminUsers = await User.countDocuments({ role: "admin" });
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("-password");

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        activeUsers,
        inactiveUsers: totalUsers - activeUsers,
        adminUsers,
        recentUsers,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all progress records
exports.getAllProgress = async (req, res) => {
  try {
    const { userId, platform, startDate, endDate } = req.query;
    
    let query = {};
    
    if (userId) query.userId = userId;
    if (platform) query.platform = platform;
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const progress = await Progress.find(query)
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .limit(100);

    res.status(200).json({
      success: true,
      count: progress.length,
      progress,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Generate user progress report
exports.generateUserReport = async (req, res) => {
  try {
    const { userId } = req.params;
    const { startDate, endDate } = req.query;

    const user = await User.findById(userId).select("-password");
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    let dateFilter = {};
    if (startDate || endDate) {
      dateFilter.date = {};
      if (startDate) dateFilter.date.$gte = new Date(startDate);
      if (endDate) dateFilter.date.$lte = new Date(endDate);
    }

    const progress = await Progress.find({ 
      userId, 
      ...dateFilter 
    }).sort({ date: -1 });

    // Calculate statistics
    const platformStats = {};
    let totalProblems = 0;

    progress.forEach((record) => {
      if (!platformStats[record.platform]) {
        platformStats[record.platform] = {
          total: 0,
          easy: 0,
          medium: 0,
          hard: 0,
        };
      }
      platformStats[record.platform].total += record.problemsSolved || 0;
      if (record.difficulty) {
        platformStats[record.platform][record.difficulty] += record.problemsSolved || 0;
      }
      totalProblems += record.problemsSolved || 0;
    });

    res.status(200).json({
      success: true,
      report: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
        period: {
          start: startDate || "All time",
          end: endDate || "Present",
        },
        summary: {
          totalProblems,
          totalActivities: progress.length,
          platformStats,
        },
        currentStats: user.platforms,
        recentActivity: progress.slice(0, 20),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Generate overall platform report
exports.generatePlatformReport = async (req, res) => {
  try {
    const users = await User.find({ isActive: true }).select("-password");
    
    const platformSummary = {
      leetcode: { users: 0, totalSolved: 0, avgSolved: 0 },
      gfg: { users: 0, totalSolved: 0, avgSolved: 0 },
      codeforces: { users: 0, avgRating: 0, totalRating: 0 },
      codechef: { users: 0, avgRating: 0, totalRating: 0 },
    };

    users.forEach((user) => {
      if (user.platforms.leetcode.username) {
        platformSummary.leetcode.users++;
        platformSummary.leetcode.totalSolved += user.platforms.leetcode.solved;
      }
      if (user.platforms.gfg.username) {
        platformSummary.gfg.users++;
        platformSummary.gfg.totalSolved += user.platforms.gfg.solved;
      }
      if (user.platforms.codeforces.username) {
        platformSummary.codeforces.users++;
        platformSummary.codeforces.totalRating += user.platforms.codeforces.rating;
      }
      if (user.platforms.codechef.username) {
        platformSummary.codechef.users++;
        platformSummary.codechef.totalRating += user.platforms.codechef.rating;
      }
    });

    // Calculate averages
    if (platformSummary.leetcode.users > 0) {
      platformSummary.leetcode.avgSolved = 
        platformSummary.leetcode.totalSolved / platformSummary.leetcode.users;
    }
    if (platformSummary.gfg.users > 0) {
      platformSummary.gfg.avgSolved = 
        platformSummary.gfg.totalSolved / platformSummary.gfg.users;
    }
    if (platformSummary.codeforces.users > 0) {
      platformSummary.codeforces.avgRating = 
        platformSummary.codeforces.totalRating / platformSummary.codeforces.users;
    }
    if (platformSummary.codechef.users > 0) {
      platformSummary.codechef.avgRating = 
        platformSummary.codechef.totalRating / platformSummary.codechef.users;
    }

    res.status(200).json({
      success: true,
      report: {
        totalActiveUsers: users.length,
        platformSummary,
        generatedAt: new Date(),
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
