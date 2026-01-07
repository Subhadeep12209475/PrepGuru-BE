import { rewriteWithAI } from "../services/ai.service.js";

export const rewriteResumeSection = async (req, res) => {
  try {
    const { sectionText, jobDescription } = req.body;

    const rewritten = await rewriteWithAI(sectionText, jobDescription);

    res.json({ rewritten });
  } catch (err) {
    res.status(500).json({ error: "AI rewrite failed" });
  }
};
