// Importing dependencies
import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
//import dotenv from "dotenv";
import cors from "cors";
//dotenv.config();

// Importing utils
import logInfo from "./utils/logInfo.js";

// Importing Routes
import userRoute from "./Routes/user.js";
import eventRoute from "./Routes/event.js";
import createEventRoute from "./Routes/createEvent.js";
import userInfoRoute from "./Routes/userInfo.js";
import userEventRoute from "./Routes/userEvent.js";
import paymentRoute from "./Routes/payment.js";
import chatbotRoute from "./Routes/chatbot.js";


import dns from "dns";

// Fix DNS SRV lookup resolution errors on Windows/local networks
try {
  dns.setDefaultResultOrder("ipv4first");
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (e) {
  console.log("DNS configuration notice:", e.message);
}

const app = express();
app.use(cors());
app.use(express.json());
const port = 5000;

const dbUrl = process.env.DATABASE_URL || "mongodb://127.0.0.1:27017/eventfind";

mongoose
  .connect(dbUrl, {
    serverSelectionTimeoutMS: 10000,
  })
  .then(() => console.log("Db connected to: " + dbUrl.split("@").pop()))
  .catch((err) => {
    console.error("MongoDB Connection Error:", err.message);
    console.log("Tip: Check internet connection or MongoDB Atlas Network Access whitelist (0.0.0.0/0)");
  });

//middleware that logs info
app.use(logInfo);
//Routes to the matching route-prefix
app.use("/user", userRoute); // Requests starting with /auth are redirected to userRoute
app.use("/api/data", eventRoute); // Requests starting with /api/data are redirected to eventRoute
app.use("/api/createevent", createEventRoute);
app.use("/userinfo", userInfoRoute);
app.use("/userevent", userEventRoute);
app.use("/payment", paymentRoute);
app.use("/api/chatbot", chatbotRoute);


app.listen(port, () => {
  console.log(`listening in ${port}`);
});
