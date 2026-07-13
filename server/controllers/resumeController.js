import Resume from "../models/Resume.js";
import { parseResume } from "../utils/resumeParser.js";
import { extractKeywords } from "../utils/keywordExtractor.js";
import { calculateATSScore } from "../utils/atsScore.js";
import { analyzeWithGemini } from "../utils/aiAnalyzer.js";

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const uint8Array = new Uint8Array(req.file.buffer);
    const extractedText = await parseResume(req.file.buffer);

    res.json({
      success: true,
      preview: extractedText.substring(0, 500),
      text: extractedText
    });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const analyzeResume = async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    if (!resumeText || !jobDescription) {
      return res.status(400).json({ error: "Missing resumeText or jobDescription" });
    }

    const jdKeywords = extractKeywords(jobDescription);
    const resumeKeywords = extractKeywords(resumeText);

    const atsScore = calculateATSScore(jdKeywords, resumeKeywords);

    const aiSuggestions = await analyzeWithGemini(resumeText, jobDescription);

    // Save to MongoDB
    const savedResume = await Resume.create({
      userId: req.user.id,
      text: resumeText,
      atsScore: atsScore,
      suggestions: aiSuggestions
    });

    res.json({
      success: true,
      atsScore,
      suggestions: aiSuggestions,
      resumeId: savedResume._id
    });
  } catch (err) {
    console.error("Analyze error:", err);
    res.status(500).json({ error: err.message });
  }
};