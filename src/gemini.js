import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: import.meta.env.VITE_OPENROUTER_KEY,
  dangerouslyAllowBrowser: true,
});

export async function analyzeIssue(description) {
  const response = await client.chat.completions.create({
    model: "google/gemini-2.5-flash",
    max_tokens: 300,
    temperature: 0,

    messages: [
      {
        role: "system",
        content: `
You are an AI assistant for a civic issue reporting app.

Return ONLY valid JSON.

Example:
{
  "category":"Road Hazard",
  "severity":"Medium",
  "department":"Public Works",
  "priority":"High"
}
        `,
      },
      {
        role: "user",
        content: `Analyze this issue:

${description}

Return ONLY JSON.`,
      },
    ],
  });

  console.log("FULL RESPONSE:", response);

  let result = response.choices?.[0]?.message?.content || "";

  console.log("RAW RESPONSE:", result);

  // Remove markdown code blocks if present
  result = result
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();

  // Find JSON inside the response
  const start = result.indexOf("{");
  const end = result.lastIndexOf("}");

  if (start === -1 || end === -1) {
    throw new Error("AI did not return valid JSON.");
  }

  result = result.substring(start, end + 1);

  console.log("JSON STRING:", result);

  try {
    return JSON.parse(result);
  } catch (err) {
    console.error("JSON Parse Error:", err);
    console.error(result);
    throw new Error("Unable to parse AI response.");
  }
}