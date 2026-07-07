const express = require("express");
const app = express();

// Middleware
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    res.send("Backend is running...");
});

module.exports = app;