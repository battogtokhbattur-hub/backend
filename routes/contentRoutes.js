import express from "express";
import multer from "multer";
import {
  getAllContents,
  getContentsBySection,
  createContent,
  updateContent,
  deleteContent,
} from "../controllers/contentController.js";

const router = express.Router();

// === Multer тохиргоо ===
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + file.originalname;
    cb(null, unique);
  },
});
const upload = multer({ storage });

// === Routes ===
router.get("/", (req, res, next) => {
  if (req.query.section) return getContentsBySection(req, res, next);
  else return getAllContents(req, res, next);
});

router.post("/", upload.single("image"), createContent);
router.put("/:id", upload.single("image"), updateContent);
router.delete("/:id", deleteContent);

export default router;
