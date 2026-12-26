import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import postRoutes from "./routes/posts.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL?.replace(/\/$/, "") || "*" }));
app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => res.json({ status: "Orbit API running" }));
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.status === 413 ? "Image is too large" : "Something went wrong" });
});

await connectDB();
app.listen(process.env.PORT || 5000, () => console.log("API ready"));