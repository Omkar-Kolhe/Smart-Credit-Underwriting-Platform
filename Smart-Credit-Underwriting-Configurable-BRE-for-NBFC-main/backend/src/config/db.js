const mongoose = require("mongoose");
const dns = require("dns");

// Ensure reliable DNS SRV resolution for MongoDB Atlas across local ISP/Windows DNS configurations
try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch (e) {
  // Ignore if unable to set custom DNS servers
}

/**
 * Connects to MongoDB Atlas using MONGO_URI from environment variables.
 * In-memory fallback is disabled.
 */
async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error("MONGO_URI environment variable is not defined in backend/.env");
  }

  await mongoose.connect(uri, {
    dbName: "nbfc_credit_db",
    serverSelectionTimeoutMS: 10000,
  });

  console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
  return mongoose.connection;
}

module.exports = connectDB;
