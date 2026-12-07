
import dns from "node:dns";
import mongoose from "mongoose";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
  try {
    const mongoUri =
      process.env.MONGODB_URI || process.env.MONGO_URI;

    if (!mongoUri) {
      throw new Error(
        "Missing MONGODB_URI or MONGO_URI in environment variables"
      );
    }

    console.log("DNS Servers:", dns.getServers());

    await mongoose.connect(mongoUri);

    console.log("MongoDB Connected Successfully");

  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    throw error;
  }
};

export default connectDB;
