
import mongoose from "mongoose";

let connectionPromise;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }
  if (connectionPromise) {
    return connectionPromise;
  }

  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error(
      "Missing MONGODB_URI or MONGO_URI in environment variables"
    );
  }

  const connect = async () => {
    try {
      await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: Number(
        process.env.MONGODB_SERVER_SELECTION_TIMEOUT_MS || 10000
      ),
      connectTimeoutMS: Number(
        process.env.MONGODB_CONNECT_TIMEOUT_MS || 10000
      ),
      });

      console.log("MongoDB Connected Successfully");
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(
        `MongoDB connection failed. Check Atlas network access, credentials, and DNS. ${message}`
      );
    }
  };

  connectionPromise = connect().finally(() => {
    connectionPromise = undefined;
  });

  return connectionPromise;
};

export default connectDB;
