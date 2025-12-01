import express from "express";
import { getAllCards } from "../controllers/cardController.js";
const router = express.Router();
router.get("/", getAllCards);
export default router;
