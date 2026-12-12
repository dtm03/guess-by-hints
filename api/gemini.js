const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent";

const roundFormat = (mode) => {
  const label = mode === "movie" ? "Movie" : "Book";
  return `${label}: [${label} Title]
Hint 1: [Challenging hint]
Hint 2: [Moderately challenging hint]
Hint 3: [Moderate hint]
Hint 4: [Easier hint]
Hint 5: [Easiest hint]`;
};

const batchPrompt = (
  mode,
) => `Generate 8 different popular ${mode} titles with 5 hints each. Make sure they are all different ${mode}s from various genres and decades. 
Format it as follows for each ${mode}:
${roundFormat(mode)}

---

Repeat this format for all 8 ${mode}s. Make sure to include the --- separator between ${mode}s.`;

const singlePrompt = (
  mode,
) => `Give me a ${mode} title of a rather popular ${mode} and five hints to help someone guess the ${mode}. 
Format it as follows:
${roundFormat(mode)}

Make sure to follow this exact format with proper line breaks.`;

const MODES = ["movie", "book"];
const REQUESTS = new Map([
  ["batch", { prompt: batchPrompt, temperature: 0.8, maxOutputTokens: 8192 }],
  ["single", { prompt: singlePrompt, temperature: 0.7, maxOutputTokens: 1024 }],
]);

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { mode, kind } = req.query;
  const request = REQUESTS.get(kind);
  if (!MODES.includes(mode) || !request) {
    return res.status(400).json({ error: "Invalid mode or kind" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "API key not configured" });
  }

  const { prompt, temperature, maxOutputTokens } = request;
  try {
    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt(mode) }] }],
        generationConfig: {
          temperature,
          maxOutputTokens,
          thinkingConfig: { thinkingBudget: 0 },
        },
      }),
    });
    if (!response.ok) {
      throw new Error(`Gemini responded with status ${response.status}`);
    }
    return res.status(200).json(await response.json());
  } catch (error) {
    console.error("Error calling Gemini API:", error.message);
    return res.status(502).json({ error: "Failed to call Gemini API" });
  }
};
