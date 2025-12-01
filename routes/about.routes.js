import { Router } from "express";
import { getAbout, createAbout, deleteAbout } from "../controllers/about.controller.js";
import upload from "../middlewares/upload.js";

const router = Router();

router.get("/", getAbout);
router.post("/", upload.single("image"), createAbout);
router.delete("/:id", deleteAbout);

export default router;
