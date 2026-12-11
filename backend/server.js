
const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const db = require("./database/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect public API routes
app.use("/api", require("./routes/publicRoutes"));

// Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// Test API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "MediBook server is running!"
    });
});

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Server port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
    console.log(`MediBook server running at http://localhost:${PORT}`);
});
