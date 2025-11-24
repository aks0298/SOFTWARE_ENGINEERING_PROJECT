const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    name: {
      type: String,
      trim: true,
    },
    dob: {
      type: Date,
    },
    bio: {
      type: String,
      default: "",
      maxlength: 500,
    },
    country: {
      type: String,
      default: "",
    },
    college: {
      type: String,
      default: "",
    },
    degree: {
      type: String,
      default: "",
    },
    branch: {
      type: String,
      default: "",
    },
    yearOfGraduation: {
      type: Number,
    },
    profileImage: {
      type: String,
      default: "",
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    platforms: {
      leetcode: {
        username: { type: String, default: "" },
        solved: { type: Number, default: 0 },
        easy: { type: Number, default: 0 },
        medium: { type: Number, default: 0 },
        hard: { type: Number, default: 0 },
        globalRank: { type: String, default: "" },
      },
      codeforces: {
        username: { type: String, default: "" },
        rating: { type: String, default: "" },
        maxRating: { type: String, default: "" },
        globalRank: { type: String, default: "" },
      },
      codechef: {
        username: { type: String, default: "" },
        rating: { type: String, default: "" },
        globalRank: { type: String, default: "" },
        countryRank: { type: String, default: "" },
        problemsSolved: { type: String, default: "" },
        stars: { type: String, default: "" },
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
