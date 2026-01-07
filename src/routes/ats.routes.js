import express from "express";
import multer from "multer";
import { analyzeResume } from "../controllers/ats.controller.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/analyze", upload.single("resume"), analyzeResume);

export default router;
