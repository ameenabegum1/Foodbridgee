
const express = require("express");
const cors = require("cors");
const donationRoutes = require("./routes/donationRoutes");
const reservationRoutes = require("./routes/reservationRoutes");
const authRoutes = require("./routes/authRoutes");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/reservations", reservationRoutes);
// Test API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to FoodBridge API!"
  });
});

// Start server after database connection
const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`FoodBridge server running on port ${PORT}`);
  });
};

startServer();
