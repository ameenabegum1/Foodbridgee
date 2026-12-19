
require("dotenv").config();
const connectDB = require("./config/db");
const app = require("./app");

// Start server after database connection
const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`FoodBridge server running on port ${PORT}`);
  });
};

startServer();
