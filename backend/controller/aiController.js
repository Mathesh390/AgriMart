import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

const summarizeTask = async (req, res, next) => {
  try {
    const { task } = req.body;

    if (typeof task !== "string" || !task.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task is required",
      });
    }

    const prompt = `
Summarize the following task in 3 short points:

${task.trim()}
`;

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const summary = sanitizeOutput(result.text);

    res.status(200).json({
      success: true,
      summary,
    });
  } catch (error) {
    next(error);
  }
};

export { summarizeTask };