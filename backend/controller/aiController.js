import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

const MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash",
];

const buildFallbackSummary = (text) => {
  const clean = text.trim();
  return [
    `1. Topic: ${clean}`,
    "2. Action: Review requirements, prepare resources, and execute step by step.",
    "3. Note: Live AI service is temporarily busy; showing quick structured summary.",
  ].join("\n");
};

const summarizeTask = async (req, res) => {
  try {
    const { task } = req.body;

    if (typeof task !== "string" || !task.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a task or question",
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        success: true,
        summary: buildFallbackSummary(task),
      });
    }

    const prompt = `
Give a clear, helpful 3-point response or summary for:

${task.trim()}
`;

    for (const model of MODELS) {
      try {
        const result = await ai.models.generateContent({
          model,
          contents: prompt,
        });

        const summary = sanitizeOutput(result.text);
        if (summary) {
          return res.status(200).json({
            success: true,
            summary,
          });
        }
      } catch (modelError) {
        console.error(`AI model ${model} failed:`, modelError.message);
      }
    }

    return res.status(200).json({
      success: true,
      summary: buildFallbackSummary(task),
    });
  } catch (error) {
    console.error("AI Summarize Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to process AI request right now.",
    });
  }
};

export { summarizeTask };
