const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();
const port = 3000;
const connectDB = require("./config/db");
require("dotenv").config({ path: "./.env" });
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const platformRoutes = require("./routes/platformRoutes");
const adminRoutes = require("./routes/adminRoutes");
const studyRoutes = require("./routes/studyRoutes");

// Middleware to parse JSON
app.use(express.json());
app.use(cors());

// Serve static files from uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
connectDB();

// Import routes

// Use routes
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/platforms", platformRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/study", studyRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Hello World from Express + MongoDB!");
});

app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
