import { parseResumePDF } from "../services/resumeParser.service.js";
import { calculateATSScore } from "../services/ats.service.js";

export const analyzeResume = async (req, res) => {
  try {
    const text = await parseResumePDF(req.file);
    const atsScore = calculateATSScore(text);

    res.json({
      atsScore,
      resumeText: text
    });
  } catch (err) {
    res.status(500).json({ error: "Resume analysis failed" });
  }
};
