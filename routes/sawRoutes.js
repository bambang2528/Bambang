import express from "express";
import { hitungSAW } from "../controllers/sawController.js";
const router = express.Router();

router.get("/hitung", hitungSAW);

export default router;
