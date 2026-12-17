import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// .env is now at project root (one level up from backend/)
dotenv.config({ path: path.join(__dirname, "..", ".env") });

import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./utils/db.js";
import userRoutes from "./routes/userRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";
import jobRoutes from "./routes/jobsRoutes.js";
import applicationRoute from "./routes/applicationRoute.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const allowedOrigin =
  process.env.NODE_ENV === "production"
    ? process.env.FRONTEND_URL || true   // On Render (same origin) or set FRONTEND_URL
    : "http://localhost:5173";

// app.use(
//   cors({
//     origin: allowedOrigin,
//     credentials: true,
//   })
// );

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://hirehub-fullstack-project.onrender.com",
    ],
    credentials: true,
  })
);

app.use("/api/v1/user", userRoutes);
app.use("/api/v1/company", companyRoutes);
app.use("/api/v1/job", jobRoutes);
app.use("/api/v1/application", applicationRoute);

// ✅ Serve built frontend in production (or if dist exists)
const frontendDist = path.join(__dirname, "..", "frontend", "dist");
app.use(express.static(frontendDist));

// Express 5 wildcard that matches root too
app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(frontendDist, "index.html"));
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  connectDB();
  console.log(`Server running on port ${PORT}`);
});