const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

async function makeUserAdmin() {
  try {
    // Get email from command line argument
    const email = process.argv[2];

    if (!email) {
      console.log("❌ Please provide an email address");
      console.log("Usage: node makeUserAdmin.js <email>");
      process.exit(1);
    }

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Find user by email
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      console.log("❌ User not found with email:", email);
      process.exit(1);
    }

    // Check if already admin
    if (user.role === "admin") {
      console.log("ℹ️  User is already an admin");
      console.log("Email:", user.email);
      console.log("Name:", user.name);
      process.exit(0);
    }

    // Update to admin role
    user.role = "admin";
    user.isActive = true;
    await user.save();

    console.log("✅ User updated to admin successfully!");
    console.log("Email:", user.email);
    console.log("Name:", user.name);
    console.log("Role:", user.role);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

makeUserAdmin();
