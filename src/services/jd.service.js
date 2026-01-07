export const jdMatchService = (resumeText, jdText) => {
  const normalize = (text) =>
    text.toLowerCase().replace(/[^a-z\s]/g, "");

  const resumeWords = new Set(normalize(resumeText).split(" "));
  const jdWords = new Set(normalize(jdText).split(" "));

  const matched = [...jdWords].filter(word => resumeWords.has(word));
  const missing = [...jdWords].filter(word => !resumeWords.has(word));

  const matchScore = Math.round((matched.length / jdWords.size) * 100);

  return {
    matchScore: Math.min(100, matchScore),
    matchedSkills: matched.slice(0, 15),
    missingSkills: missing.slice(0, 15)
  };
};
