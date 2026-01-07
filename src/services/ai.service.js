import OpenAI from "openai";

export const rewriteWithAI = async (sectionText, jobDescription) => {
  // ✅ Check at runtime (not import time)
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is missing in environment variables");
  }

  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });

  const prompt = `
Rewrite the following resume section to be ATS-friendly
and aligned with the job description.

Resume Section:
${sectionText}

Job Description:
${jobDescription}

Rules:
- Use strong action verbs
- Be concise
- ATS optimized
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }]
  });

  return response.choices[0].message.content;
};
