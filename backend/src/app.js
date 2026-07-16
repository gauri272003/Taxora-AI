require("dotenv").config();
const express = require("express");
const app = express();
const authRoutes = require("./routes/auth.routes");

// Middleware
app.use(express.json());// Middleware to parse incoming JSON requests

// Test Route
app.use("/api/auth", authRoutes);


app.get("/", (req, res) => {
    res.send("Backend is running...");
});

module.exports = app;