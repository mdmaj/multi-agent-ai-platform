import "dotenv/config";
import express from "express";
import dotenv from "dotenv";
import dns from "node:dns";
import { existsSync, readFileSync } from "node:fs";
import mongoose from "mongoose";
import path from "node:path";
import proxy from "express-http-proxy";
import cors from "cors"
import cookieParser from "cookie-parser";
import { fileURLToPath } from "node:url";
import protect from "./middleware/auth.middleware.js";
import getCurrentUser from "./controllers/user.controller.js";
import { proxywithHeader } from "./utils/proxyWithHeader.js";
import { getServiceBaseUrl } from "../shared/serviceUrl.js";

const port = process.env.PORT;

if (process.env.NODE_ENV !== "production") {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
}

const app = express();
const gatewayDirectory = path.dirname(fileURLToPath(import.meta.url));
const authEnvPath = path.resolve(gatewayDirectory, "../services/auth/.env");

if (
  process.env.NODE_ENV !== "production" &&
  !process.env.MONGODB_URI &&
  !process.env.MONGO_URI &&
  existsSync(authEnvPath)
) {
  const authEnv = dotenv.parse(readFileSync(authEnvPath));
  const mongoUri = authEnv.MONGODB_URI || authEnv.MONGO_URI;
  if (mongoUri) {
    process.env.MONGODB_URI = mongoUri;
  }
}

const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

app.use(cors({
  origin:process.env.FRONTEND_URL,
  credentials:true,
}))

app.use(cookieParser())
app.use("/api/auth", proxy(getServiceBaseUrl(process.env.AUTH_SERVICE, "AUTH_SERVICE")))
app.use("/api/chat", protect,proxywithHeader(process.env.CHAT_SERVICE, "CHAT_SERVICE"))
app.use("/api/agent", protect,proxywithHeader(process.env.AGENT_SERVICE, "AGENT_SERVICE"))
app.use("/api/billing", protect,proxywithHeader(process.env.BILLING_SERVICE, "BILLING_SERVICE"))
app.get("/api/me",protect, getCurrentUser)
app.get("/", (req, res) => {
  res.json({message : "Hello from  Gateway"});
});
const startServer = async () => {
  try {
    if (!mongoUri) {
      throw new Error("Missing MONGODB_URI or MONGO_URI in environment variables");
    }

    await mongoose.connect(mongoUri);
    console.log("Gateway MongoDB Connected Successfully");

    const server = app.listen(port,"0.0.0.0", () => {
      console.log(`Gateway Started at Port : ${port}`);
    });

    server.on("error", (error) => {
      console.error("Gateway failed to listen:", error.message);
      process.exitCode = 1;
    });
  } catch (error) {
    console.error("Gateway startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
