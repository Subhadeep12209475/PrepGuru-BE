import fs from "fs";
import parsePDF from "../services/pdfParser.js";
import runATS from "../services/atsEngine.js";

export const analyzeResume = async (req, res) => {
  try {
    // 🔒 Safety checks
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume PDF is required"
      });
    }

    const resumePath = req.file.path;
    const jobDescription = req.body.jobDescription || "";

    // 📄 Parse PDF
    const resumeText = await parsePDF(resumePath);

    // 🧠 Run ATS engine
    const atsResult = runATS(resumeText, jobDescription);

    // 🧹 Cleanup uploaded file
    fs.unlinkSync(resumePath);

    // ✅ CONSISTENT API RESPONSE
    return res.json({
      success: true,
      atsScore: atsResult.atsScore ?? atsResult.score ?? 0,
      matchedKeywords: atsResult.matchedKeywords || [],
      missingKeywords: atsResult.missingKeywords || [],
      totalKeywords: atsResult.totalKeywords || 0
    });

  } catch (err) {
    console.error("ATS ERROR:", err);

    return res.status(500).json({
      success: false,
      message: "ATS analysis failed",
      error: err.message
    });
  }
};
