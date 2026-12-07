import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import router from "./routes/chat.routes.js";


const app = express();
const PORT = process.env.PORT || 8002;

// Middleware
app.use(express.json());
app.use("/",router)
// Health Check

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Hello from Chat Service",
  });
});

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "127.0.0.1", () => {
      console.log(`Chat Service started at port: ${PORT}`);
    });
  } catch (error) {
    console.error("Chat Service startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
