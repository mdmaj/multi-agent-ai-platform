import "dotenv/config";
import express from "express";
import router from "./routes/agent.route.js";



const app = express();
const PORT = process.env.PORT || 8003;

// Middleware
app.use(express.json());
app.use("/",router)

app.use((err, req, res, next)=>{
  if(err.status){
    if (err.status === 429 && err.data?.remainingTime) {
      res.setHeader("Retry-After", String(err.data.remainingTime))
    }
    return res.status(err.status).json(err.data)
  }
  return res.status(500).json({message:`agent error ${err}`})
})
// Health Check

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Hello from Agent Service",
  });
});

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Agent Service started at port: ${PORT}`);
});
