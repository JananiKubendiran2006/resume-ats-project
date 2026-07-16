import dotenv from "dotenv";
dotenv.config();

export const analyzeWithGemini = async (resumeText, jobDescription) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is undefined");
    }

    const prompt = buildPrompt(resumeText, jobDescription);

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }]
            }
          ]
        })
      }
    );

    const data = await response.json();

    console.log("Gemini raw response:", JSON.stringify(data));

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      throw new Error(
        "Empty Gemini response. Full response: " + JSON.stringify(data)
      );
    }

    try {
      const parsed = JSON.parse(
        rawText
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim()
      );
      return parsed;
    } catch {
      return { raw: rawText };
    }
  } catch (error) {
    console.error("Gemini analysis error:", error);
    throw new Error("Failed to analyze with Gemini: " + error.message);
  }
};

const buildPrompt = (resumeText, jobDescription) => `
You are an ATS resume analyzer.
Return STRICT JSON only.
Do not wrap in markdown.
Do not include backticks.
Do not include explanations.

Use this exact schema:
{
  "matchScore": number (0-100),
  "missingSkills": [string],
  "strengths": [string],
  "suggestions": [string],
  "improvedBulletPoints": [string]
}

Resume:
${resumeText}

Job Description:
${jobDescription}
`;