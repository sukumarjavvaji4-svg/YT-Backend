const dns = require('dns')
const mongoose = require('mongoose')
require("dotenv").config();

// Some networks/ISPs/routers fail the SRV lookups needed by mongodb+srv:// URIs
// (error: "querySrv ECONNREFUSED"). Use public DNS resolvers for Node.
dns.setServers(['8.8.8.8', '1.1.1.1'])

async function createDB() {
  const uri = process.env.MONGO_URI
  if (!uri) {
    throw new Error("MONGO_URI is not defined. Check your .env file.")
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000, // fail fast with the real error instead of a 10s buffering timeout
    });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    throw err;
  }
}


module.exports = createDB
