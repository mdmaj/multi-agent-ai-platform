
import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import router from "./routes/billing.route.js";


const app = express();
const PORT = process.env.PORT || 8004;

// Middleware
app.use(express.json());

app.use("/",router)
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Hello from Billing Service",
  });
});

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "127.0.0.1", () => {
      console.log(`Billing Service started at port: ${PORT}`);
    });
  } catch (error) {
    console.error("Billing Service startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
