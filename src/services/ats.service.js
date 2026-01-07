export const calculateATSScore = (text) => {
  const lengthScore = Math.min(60, text.length / 100);
  const keywordScore = Math.min(40, text.match(/\b(experience|skills|projects)\b/gi)?.length * 10 || 0);

  return Math.min(100, Math.round(lengthScore + keywordScore));
};
