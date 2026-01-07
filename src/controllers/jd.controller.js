import { jdMatchService } from "../services/jd.service.js";

export const matchJobDescription = (req, res) => {
  const { resumeText, jobDescription } = req.body;

  const result = jdMatchService(resumeText, jobDescription);
  res.json(result);
};
