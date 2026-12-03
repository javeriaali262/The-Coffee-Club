// Express server, database aur API routes ke liye zaroori packages import karta hai.
import express from "express";
// .env file ki settings process.env mein load karta hai.
import "dotenv/config";
// MongoDB se connection aur connection status check karne ke liye mongoose import hai.
import mongoose from "mongoose";
// Frontend ko backend API call karne ki ijazat deta hai.
import cors from "cors";
// Upload folder ka absolute path banane ke helpers hain.
import { dirname, join } from "node:path";
// Is file ka path nikalne ke liye URL helper import hai.
import { fileURLToPath } from "node:url";
// Product aur baqi API endpoints ke routes import hote hain.
import productRoutes from "./routes/productRoutes.js";
import appRoutes from "./routes/appRoutes.js";

// Server start karne se pehle zaroori environment settings check karta hai.
for (const key of ["MONGODB_URI", "JWT_SECRET"]) {
  if (!process.env[key]) {
    // Setting missing ho to error batata hai aur server band kar deta hai.
    console.error(`Missing environment variable: ${key}`);
    process.exit(1);
  }
}

// MongoDB ka connection address environment se leta hai.
const MONGODB_URI = process.env.MONGODB_URI;
// Express app bana kar backend server ki configuration shuru karta hai.
const app = express();
// Backend folder ka path nikalta hai taa-ke uploads ka path ban sake.
const backendDirectory = dirname(fileURLToPath(import.meta.url));

// Frontend origin allow karta hai aur credential wali requests enable karta hai.
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  credentials: true,
}));
// JSON request body ko JavaScript object mein parse karta hai.
app.use(express.json());
// Product images ko /uploads URL se browser mein serve karta hai.
app.use("/uploads", express.static(join(backendDirectory, "uploads")));
// Product se related requests product routes ko bhejta hai.
app.use("/add_product", productRoutes);
// /api se shuru hone wali requests application routes ko bhejta hai.
app.use("/api", appRoutes);
// Server aur database ka current status check karne ka endpoint hai.
app.get("/health", (_req, res) => {
  res.json({ server: "running", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});
// Port 3000 par HTTP server start karta hai.
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

// Environment mein diye gaye address se MongoDB connect karta hai.
mongoose.connect(MONGODB_URI)
  .then(() => {
    // Connection kamyab ho to console mein batata hai.
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    // Connection fail ho to asal error console mein dikhata hai.
    console.error("Error connecting to MongoDB:", error);
  });

// App ko export karta hai taa-ke doosri files ise import kar saken.
export default app;
