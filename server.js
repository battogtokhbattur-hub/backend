import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/database.js";
import aboutRoutes from "./routes/about.routes.js";
import contentRoutes from "./routes/contentRoutes.js"; // ✅ ШИНЭЭР НЭМСЭН

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(express.json());
app.use("/uploads", express.static("uploads"));

// ROUTES
app.use("/api/about", aboutRoutes);
app.use("/api/contents", contentRoutes); // ✅ ЗӨВ

app.get("/", (req, res) => res.send("Backend running!"));

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected");

    app.listen(PORT, () =>
      console.log(`Server running at http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error("Error starting server:", err);
  }
};

startServer();
