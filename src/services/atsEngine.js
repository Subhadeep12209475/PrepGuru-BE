export default function runATS(resumeText, jobDesc = "") {
  const resumeKeywords = extractKeywords(resumeText);
  const jdKeywords = extractKeywords(jobDesc);

  // 🧠 CASE 1: NO JOB DESCRIPTION PROVIDED
  if (jdKeywords.length === 0) {
    return {
      atsScore: Math.min(100, resumeKeywords.length * 2), // basic resume strength
      matchedKeywords: resumeKeywords.slice(0, 15),
      missingKeywords: [],
      totalKeywords: resumeKeywords.length
    };
  }

  // 🧠 CASE 2: NORMAL ATS MATCHING
  const matched = jdKeywords.filter(k =>
    resumeKeywords.includes(k)
  );

  const missing = jdKeywords.filter(k =>
    !resumeKeywords.includes(k)
  );

  const score = Math.round(
    (matched.length / jdKeywords.length) * 100
  );

  return {
    atsScore: score,
    matchedKeywords: matched.slice(0, 15),
    missingKeywords: missing.slice(0, 15),
    totalKeywords: jdKeywords.length
  };
}

function extractKeywords(text) {
  if (!text) return [];

  return [
    ...new Set(
      text
        .toLowerCase()
        .match(/\b[a-z]{3,}\b/g)
    )
  ];
}
