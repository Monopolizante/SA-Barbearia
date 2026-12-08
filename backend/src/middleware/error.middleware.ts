const express = require("express");
const app = express();

// Middleware to parse JSON
app.use(express.json());

app.use((err, req, res, next) => {
  console.error(err.stack); // Log the error

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});