const User = require("../models/User");
const { scrapeCodeChefProfile } = require("../scrapeCodeChef");
const { scrapeCodeforcesProfile } = require("../scrapeCodeforces");
const path = require("path");
const fs = require("fs");

// Get user profile by ID
const getUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        dob: user.dob,
        bio: user.bio,
        country: user.country,
        college: user.college,
        degree: user.degree,
        branch: user.branch,
        yearOfGraduation: user.yearOfGraduation,
        profileImage: user.profileImage,
        platforms: user.platforms,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update user profile
const updateUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const {
      name,
      dob,
      bio,
      country,
      college,
      degree,
      branch,
      yearOfGraduation,
      profileImage,
    } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update fields if provided
    if (name !== undefined) user.name = name;
    if (dob !== undefined) user.dob = dob;
    if (bio !== undefined) user.bio = bio;
    if (country !== undefined) user.country = country;
    if (college !== undefined) user.college = college;
    if (degree !== undefined) user.degree = degree;
    if (branch !== undefined) user.branch = branch;
    if (yearOfGraduation !== undefined) user.yearOfGraduation = yearOfGraduation;
    if (profileImage !== undefined) user.profileImage = profileImage;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        dob: user.dob,
        bio: user.bio,
        country: user.country,
        college: user.college,
        degree: user.degree,
        branch: user.branch,
        yearOfGraduation: user.yearOfGraduation,
        profileImage: user.profileImage,
        platforms: user.platforms,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update platform usernames
const updatePlatformUsernames = async (req, res) => {
  try {
    const { userId } = req.params;
    const { leetcode, codeforces, codechef } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update platform usernames
    if (leetcode !== undefined) {
      user.platforms.leetcode.username = leetcode;
    }
    if (codeforces !== undefined) {
      user.platforms.codeforces.username = codeforces;
    }
    if (codechef !== undefined) {
      user.platforms.codechef.username = codechef;
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "Platform usernames updated successfully",
      platforms: user.platforms,
    });
  } catch (error) {
    console.error("Update platforms error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Update platform stats (can be called by scrapers or manually)
const updatePlatformStats = async (req, res) => {
  try {
    const { userId } = req.params;
    const { platform, stats } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Validate platform
    if (!["leetcode", "codeforces", "codechef"].includes(platform)) {
      return res.status(400).json({ message: "Invalid platform" });
    }

    // Update platform stats
    if (platform === "leetcode" && stats) {
      if (stats.solved !== undefined) user.platforms.leetcode.solved = stats.solved;
      if (stats.easy !== undefined) user.platforms.leetcode.easy = stats.easy;
      if (stats.medium !== undefined) user.platforms.leetcode.medium = stats.medium;
      if (stats.hard !== undefined) user.platforms.leetcode.hard = stats.hard;
      if (stats.globalRank !== undefined) user.platforms.leetcode.globalRank = stats.globalRank;
    } else if (platform === "codeforces" && stats) {
      if (stats.rating !== undefined) user.platforms.codeforces.rating = stats.rating;
      if (stats.maxRating !== undefined) user.platforms.codeforces.maxRating = stats.maxRating;
      if (stats.globalRank !== undefined) user.platforms.codeforces.globalRank = stats.globalRank;
    } else if (platform === "codechef" && stats) {
      if (stats.rating !== undefined) user.platforms.codechef.rating = stats.rating;
      if (stats.stars !== undefined) user.platforms.codechef.stars = stats.stars;
      if (stats.globalRank !== undefined) user.platforms.codechef.globalRank = stats.globalRank;
      if (stats.countryRank !== undefined) user.platforms.codechef.countryRank = stats.countryRank;
      if (stats.problemsSolved !== undefined) user.platforms.codechef.problemsSolved = stats.problemsSolved;
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: `${platform} stats updated successfully`,
      platforms: user.platforms,
    });
  } catch (error) {
    console.error("Update platform stats error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get Codeforces profile data by scraping
const getCodeforcesProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const { userId } = req.query; // Optional: to update user's profile

    if (!username) {
      return res.status(400).json({ 
        success: false,
        message: "Codeforces username is required" 
      });
    }

    console.log(`Fetching Codeforces profile for: ${username}`);
    
    // Scrape Codeforces profile
    const profileData = await scrapeCodeforcesProfile(username);

    // If userId is provided, update the user's profile in database
    if (userId) {
      const user = await User.findById(userId);
      
      if (user) {
        user.platforms.codeforces = {
          username: profileData.username || username,
          rating: profileData.rating || "",
          maxRating: profileData.maxRating || "",
          globalRank: profileData.globalRank || "",
        };
        
        await user.save();
        console.log(`Updated Codeforces data for user ${userId}`);
      }
    }

    res.status(200).json({
      success: true,
      data: profileData,
    });
  } catch (error) {
    console.error("Codeforces scraping error:", error);
    
    // Handle specific error types
    if (error.response?.status === 400 || error.response?.data?.comment?.includes('not found')) {
      return res.status(404).json({
        success: false,
        message: `Codeforces user '${username}' not found. Please check the username.`,
      });
    }
    
    if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      return res.status(408).json({
        success: false,
        message: "Request timeout. Codeforces API is taking too long to respond. Please try again.",
      });
    }
    
    res.status(500).json({ 
      success: false,
      message: "Failed to fetch Codeforces profile. The API may be temporarily unavailable.", 
      error: error.message 
    });
  }
};

// Get CodeChef profile data by scraping
const getCodeChefProfile = async (req, res) => {
  try {
    const { username } = req.params;
    const { userId } = req.query; // Optional: to update user's profile

    if (!username) {
      return res.status(400).json({ 
        success: false,
        message: "CodeChef username is required" 
      });
    }

    console.log(`Fetching CodeChef profile for: ${username}`);
    
    // Scrape CodeChef profile
    const profileData = await scrapeCodeChefProfile(username);

    // If userId is provided, update the user's profile in database
    if (userId) {
      const user = await User.findById(userId);
      
      if (user) {
        user.platforms.codechef = {
          username: profileData.username || username,
          rating: profileData.rating || "",
          globalRank: profileData.globalRank || "",
          countryRank: profileData.countryRank || "",
          problemsSolved: profileData.problemsSolved || "",
          stars: profileData.stars || "",
        };
        
        await user.save();
        console.log(`Updated CodeChef data for user ${userId}`);
      }
    }

    res.status(200).json({
      success: true,
      data: profileData,
    });
  } catch (error) {
    console.error("CodeChef scraping error:", error);
    
    // Handle specific error types
    if (error.response?.status === 404) {
      return res.status(404).json({
        success: false,
        message: `CodeChef user '${username}' not found. Please check the username.`,
      });
    }
    
    if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      return res.status(408).json({
        success: false,
        message: "Request timeout. CodeChef is taking too long to respond. Please try again.",
      });
    }
    
    res.status(500).json({ 
      success: false,
      message: "Failed to fetch CodeChef profile. Note: CodeChef loads data dynamically and may have limited public data access.", 
      error: error.message 
    });
  }
};

// Upload profile picture
const uploadProfilePicture = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!req.file) {
      return res.status(400).json({ 
        success: false,
        message: "No file uploaded" 
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      // Delete uploaded file if user not found
      fs.unlinkSync(req.file.path);
      return res.status(404).json({ 
        success: false,
        message: "User not found" 
      });
    }

    // Delete old profile picture if exists
    if (user.profileImage) {
      const oldImagePath = path.join(__dirname, "..", user.profileImage);
      if (fs.existsSync(oldImagePath)) {
        try {
          fs.unlinkSync(oldImagePath);
        } catch (error) {
          console.error("Error deleting old profile picture:", error);
        }
      }
    }

    // Save new profile picture path (relative to backend directory)
    const relativePath = path.join("uploads", "profile-pictures", req.file.filename);
    user.profileImage = relativePath;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile picture uploaded successfully",
      profileImage: relativePath,
      imageUrl: `http://localhost:3000/${relativePath.replace(/\\/g, '/')}`
    });
  } catch (error) {
    console.error("Upload profile picture error:", error);
    // Delete uploaded file on error
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ 
      success: false,
      message: "Server error", 
      error: error.message 
    });
  }
};

// Delete profile picture
const deleteProfilePicture = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ 
        success: false,
        message: "User not found" 
      });
    }

    if (!user.profileImage) {
      return res.status(400).json({ 
        success: false,
        message: "No profile picture to delete" 
      });
    }

    // Delete profile picture file
    const imagePath = path.join(__dirname, "..", user.profileImage);
    if (fs.existsSync(imagePath)) {
      try {
        fs.unlinkSync(imagePath);
      } catch (error) {
        console.error("Error deleting profile picture file:", error);
      }
    }

    // Remove profile picture from database
    user.profileImage = "";
    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile picture deleted successfully"
    });
  } catch (error) {
    console.error("Delete profile picture error:", error);
    res.status(500).json({ 
      success: false,
      message: "Server error", 
      error: error.message 
    });
  }
};

module.exports = {
  getUserProfile,
  updateUserProfile,
  updatePlatformUsernames,
  updatePlatformStats,
  getCodeChefProfile,
  getCodeforcesProfile,
  uploadProfilePicture,
  deleteProfilePicture,
};
