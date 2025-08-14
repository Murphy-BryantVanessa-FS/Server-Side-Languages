// All routing will be attached to this variable

const express = require("express");
const app = express();
const router = require("./routes");

app.use(express.json());

// Root route
// GET http://localhost:3000/
app.get("/", (req, res) => {
  console.log("GET");
  res.status(200).json({ message: "Service is up" });
});

// Mount API routes
// All CRUD endpoints will be under http://localhost:3000/api
app.use("/api", router);

// 404 handler
app.use((req, res, next) => {
  const error = new Error("Not Found");
  error.status = 404;
  next(error);
});

// Error handler
app.use((err, req, res, next) => {
  console.log("ERROR >>>", err);
  res
    .status(err.status || 500)
    .json({ messsage: err.message, status: err.status });
});

module.exports = app;
