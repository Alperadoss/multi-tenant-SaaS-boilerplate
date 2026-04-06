import path from "path";
import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import userRoutes from "./routes/userRoutes.js";
import adminRouter from "./routes/adminRoutes.js";
import locationRouter from "./routes/locationRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";
import cors from "cors";
import { forceAdmin, protect } from "./middleware/authMiddleware.js";
const port = process.env.PORT || 5000;
import { dirname } from "path";
import fs from "fs";
import { fileURLToPath } from "url";
connectDB();

const app = express();

app.use(cookieParser());
app.use(
  cors({
    origin: process.env.NODE_ENV === "production"
      ? process.env.CLIENT_URL.split(",")
      : "http://localhost:3000",
    credentials: true, // Allow credentials
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Create templates directory if it doesn't exist
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const templatesDir = path.join(__dirname, "templates");
if (!fs.existsSync(templatesDir)) {
  fs.mkdirSync(templatesDir);
}

app.use("/api/users", userRoutes);
app.use("/api/admin", protect, forceAdmin, adminRouter);
app.use("/api/locations", protect, locationRouter);
app.use("/api/companies", protect, companyRoutes);

if (process.env.NODE_ENV === "production") {
  const __dirname = path.resolve();
  app.use(express.static(path.join(__dirname, "/frontend/dist")));

  app.get("*", (req, res) =>
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"))
  );
} else {
  app.get("/", (req, res) => {
    res.send("API is running....");
  });
}

app.use(notFound);
app.use(errorHandler);

app.listen(port, () => console.log(`Server started on port ${port}`));
