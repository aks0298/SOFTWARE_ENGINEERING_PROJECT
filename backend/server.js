/*const express = require("express");
const app = express();
const port = 3000; // You can choose any available port
app.get("/", (req, res) => {
  res.send("Hello World from Express!");
});
app.listen(port, () => {
  console.log(`Express server listening at http://localhost:${port}`);
});
*/
const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;
const connectDB = require("./config/db");
require("dotenv").config({ path: "./.env" });
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const platformRoutes = require("./routes/platformRoutes");

// Middleware to parse JSON
app.use(express.json());
app.use(cors());

// Connect to MongoDB
connectDB();

// Import routes

// Use routes
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/platform", platformRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("Hello World from Express + MongoDB!");
});

app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
