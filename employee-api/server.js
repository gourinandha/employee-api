require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const employeeRoutes = require("./routes/employeeRoutes");
const errorHandler = require("./middleware/errorHandling");

const app = express();
app.use(express.json());

app.use("/api/employees", employeeRoutes);
app.use(errorHandler);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT || 5000, () => {
      console.log("Server is running");
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message);
  });