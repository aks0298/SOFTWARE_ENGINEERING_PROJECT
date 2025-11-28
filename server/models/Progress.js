const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
    platform: {
      type: String,
      enum: ["leetcode", "gfg", "codeforces", "codechef"],
      required: true,
    },
    activity: {
      type: String,
      required: true,
    },
    details: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    problemsSolved: {
      type: Number,
      default: 0,
    },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard", ""],
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Progress", progressSchema);
