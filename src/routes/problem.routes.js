import express from "express";
import Problem from "../models/Problem.js";

const router = express.Router();

/* GET ALL PROBLEMS */
router.get("/", async (req, res) => {
  try {
    const problems = await Problem.find().sort({ id: 1 });
    res.json(problems);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch problems" });
  }
});

/* GET SINGLE PROBLEM */
router.get("/:id", async (req, res) => {
  try {
    const problem = await Problem.findOne({ id: req.params.id });
    if (!problem) return res.status(404).json({ message: "Not found" });
    res.json(problem);
  } catch (err) {
    res.status(500).json({ message: "Error" });
  }
});

export default router;
