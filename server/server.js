import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";

import connectDb from "./configs/db.js";
import authRoutes from "./routes/authRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import aiRoute from "./routes/aiRoute.js";
import commentRoutes from "./routes/commentRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import userRoutes from "./routes/userRoutes.js";


/*const result=dotenv.config();
console.log("PORT:", process.env.PORT);
console.log("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
console.log("API Key:", process.env.CLOUDINARY_API_KEY);
console.log(result);
console.log("Loaded PORT:", process.env.PORT);*/

const app = express();

  connectDb();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/comment", commentRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/ai", aiRoute);
app.use("/api/user", userRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("🚀 AI Blog Backend Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});