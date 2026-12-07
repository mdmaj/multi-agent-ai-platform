
import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import router from "./routes/auth.route.js";

const app = express();
const PORT = process.env.PORT || 8001;

// Middleware
app.use(express.json());

// Health Check
app.use('/',router)
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Hello from Auth Service",
  });
});

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "127.0.0.1", () => {
      console.log(`Auth Service started at port: ${PORT}`);
    });
  } catch (error) {
    console.error("Auth Service startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
