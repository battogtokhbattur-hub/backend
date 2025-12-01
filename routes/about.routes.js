import express from "express";
import multer from "multer";
import { getAbout, createAbout, deleteAbout } 
  from "../controllers/about.controller.js"; // ← энд зассан

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.get("/", getAbout);
router.post("/", upload.single("image"), createAbout);
router.delete("/:id", deleteAbout);

export default router;
