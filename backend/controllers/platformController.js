const User = require("../models/User");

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

module.exports = { updatePlatform };
