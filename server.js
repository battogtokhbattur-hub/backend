// server.js (Зөв хувилбар)
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url"; // <--- Шаардлагатай импорт
import sequelize from "./config/database.js";

// ... (ROUTES импортууд) ...

dotenv.config();

// =========================
//    ESM-д __dirname-ийг үүсгэх
// =========================
// 'path' болон 'fileURLToPath'-ийг импортолсны дараа, 'app'-ийг ашиглахаас өмнө хийх ёстой.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// ... (CORS SETTINGS) ...

// =========================
//     EXPRESS SETTINGS
// =========================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// STATIC FILES - UPLOADS
// ✅ Одоо __dirname тодорхойлогдсон тул асуудалгүй ажиллана.
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ... (бусад кодууд) ...