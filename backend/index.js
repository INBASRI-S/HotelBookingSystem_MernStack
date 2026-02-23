const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("./models/User");
const app = express();
app.use(cors());
app.use(express.json());
require("dotenv").config();

const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  console.error("MONGODB_URI not set in environment");
  process.exit(1);
}
mongoose
  .connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((err) => {
    console.error("MongoDB connection error", err);
    process.exit(1);
  });
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";
const authRoutes = require("./routes/auth");
app.use("/api", authRoutes);
const bookingRoutes = require("./routes/booking");
app.use("/api", bookingRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});