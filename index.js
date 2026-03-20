import fs from "fs";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

// Debug (optional - remove later)
if (!process.env.OPENAI_API_KEY) {
  console.log("❌ API key not found. Check your .env file");
  process.exit(1);
}

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Get input
const input = process.argv[2];

if (!input) {
  console.log("❌ Please provide input text or file path");
  process.exit(1);
}

// Read text (file or direct input)
let text = "";
try {
  text = fs.existsSync(input)
    ? fs.readFileSync(input, "utf-8")
    : input;
} catch (err) {
  console.log("❌ Error reading input:", err.message);
  process.exit(1);
}

// Main function
async function run() {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `
Extract the following from the text:

1. One sentence summary
2. Three key points
3. Sentiment (positive / neutral / negative)

Text:
${text}

Return strictly in JSON format like:
{
  "summary": "...",
  "key_points": ["...", "...", "..."],
  "sentiment": "..."
}
          `,
        },
      ],
    });

    const output = response.choices[0].message.content;

    console.log("\n✅ RESULT:\n");
    console.log(output);

  } catch (err) {
    console.log("❌ API Error:", err.message);
  }
}

run();