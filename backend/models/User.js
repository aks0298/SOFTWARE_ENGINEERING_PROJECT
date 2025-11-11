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
    platforms: {
      leetcode: {
        username: { type: String, default: "" },
        solved: { type: Number, default: 0 },
        easy: { type: Number, default: 0 },
        medium: { type: Number, default: 0 },
        hard: { type: Number, default: 0 },
      },
      gfg: {
        username: { type: String, default: "" },
        solved: { type: Number, default: 0 },
      },
      codeforces: {
        username: { type: String, default: "" },
        rating: { type: Number, default: 0 },
        maxRating: { type: Number, default: 0 },
      },
      codechef: {
        username: { type: String, default: "" },
        rating: { type: Number, default: 0 },
        stars: { type: Number, default: 0 },
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
