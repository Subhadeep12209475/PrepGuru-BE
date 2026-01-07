
import express from "express";
import User from "../models/User.js";

const router = express.Router();

router.post("/solve", async (req, res) => {
  const { userId, problemId } = req.body;
  const user = await User.findById(userId);
  if (!user.solvedProblems.includes(problemId)) {
    user.solvedProblems.push(problemId);
    await user.save();
  }
  res.json(user);
});

export default router;
