import dns from "node:dns";
import mongoose from "mongoose";
import { env } from "./env.js";

let isConnected = false;

const connectDB = async () => {
  if (isConnected || mongoose.connection.readyState === 1) {
    return;
  }

  if (process.platform === "win32" && env.mongoUri.startsWith("mongodb+srv://")) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  }

  mongoose.connection.on("connected", () => {
    isConnected = true;
    console.log("Database Connected");
  });

  try {
    await mongoose.connect(env.mongoUri, { dbName: env.dbName });
  } catch (error) {
    // Fallback to public DNS if local DNS refuses SRV lookups for mongodb+srv://
    if (error.code === "ECONNREFUSED" && env.mongoUri.startsWith("mongodb+srv://")) {
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
      await mongoose.connect(env.mongoUri, { dbName: env.dbName });
    } else {
      throw error;
    }
  }

  mongoose.connection.on("error", (err) => {
    console.error("MongoDB connection error:", err.message);
  });
};

export default connectDB;
