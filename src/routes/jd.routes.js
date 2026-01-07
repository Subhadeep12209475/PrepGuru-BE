import express from "express";
import { matchJobDescription } from "../controllers/jd.controller.js";

const router = express.Router();

router.post("/jd-match", matchJobDescription);

export default router;
