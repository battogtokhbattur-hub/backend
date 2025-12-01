import express from "express";
import upload from "../middlewares/upload.js";
import {
  getAllContents,
  getContentsBySection,
  createContent,
  updateContent,
  deleteContent,
} from "../controllers/contentController.js";

const router = express.Router();

router.get("/", getAllContents);
router.get("/section", getContentsBySection);
router.post("/", upload.single("image"), createContent);
router.put("/:id", upload.single("image"), updateContent);
router.delete("/:id", deleteContent);

export default router;
