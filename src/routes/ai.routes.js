import express from "express";
import { rewriteResumeSection } from "../controllers/ai.controller.js";

const router = express.Router();

router.post("/rewrite", rewriteResumeSection);

export default router;
