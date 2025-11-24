const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;
const connectDB = require("./config/db");
require("dotenv").config({ path: "./.env" });
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const platformRoutes = require("./routes/platformRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Middleware to parse JSON
app.use(express.json());
app.use(cors());

// Connect to MongoDB
connectDB();

// Import routes

// Use routes
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/platforms", platformRoutes);
app.use("/api/admin", adminRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Hello World from Express + MongoDB!");
});

app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
