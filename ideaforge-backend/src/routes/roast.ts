import express from 'express';
// import { requireAuth } from '../middleware/auth'; // Roast is a free public tool
import { generateBlueprint } from '../services/ai';

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { ideaSentence } = req.body;

        if (!ideaSentence || typeof ideaSentence !== 'string') {
            return res.status(400).json({ error: "Missing or invalid 'ideaSentence'." });
        }

        if (ideaSentence.length > 350) {
            return res.status(400).json({ error: "Idea sentence is too long. Keep it short and punchy." });
        }

        // Construct the strictly controlled Roast prompt
        const prompt = `
ROAST MODE — Active for /api/roast endpoint.

Input: "${ideaSentence}"
Output: Exactly 3 sentences + a score. Nothing more. Nothing else.

Sentence 1 — The Problem:
  Name the single biggest structural problem with this idea.
  Name real competitors if they exist. Be specific and accurate.
  Example: "You are entering a market where Notion, Obsidian, and
  Roam Research have $100M+ in funding and millions of loyal users
  who evangelize their tools like religions."

Sentence 2 — The Reality:
  Explain why this is a real structural problem, not just an annoyance.
  What does it mean for the founder's actual path to customers?
  Example: "Your path to 1,000 users requires convincing people to
  abandon a tool they have spent 2 years building their second brain
  inside — that is not a distribution problem, it is a psychology
  problem with a near-zero conversion rate."

Sentence 3 — The Hook:
  End with the ONE specific pivot or angle that could make this work.
  This is what makes people share the roast — they feel seen and
  given a direction, not just dismissed.
  Example: "If you narrowed to note-taking specifically for medical
  residents who need HIPAA compliance, you would have a defensible
  niche that Notion legally cannot touch."

Score:
  Calculate standard Opportunity Score (0–100).
  Apply full calibration rules from master prompt.
  DO NOT inflate scores because this is a free tool.
  An inflated roast score destroys the brand.

Format your response as JSON:
{
  "roast": "[Sentence 1]. [Sentence 2]. [Sentence 3].",
  "score": [integer 0-100],
  "verdict": "[EXCEPTIONAL|VIABLE|NEEDS WORK|CROWDED|DO NOT BUILD]",
  "pivot": "[The sharper angle in one sentence]"
}

Tone: Sharp. Specific. Honest. Not cruel. Not motivational.
You are a brilliant senior VC with no time for vagueness.
Under 120 words total for the roast. Brevity is respect.

Verdict thresholds:
  EXCEPTIONAL  = 85+
  VIABLE       = 70–84
  NEEDS WORK   = 50–69
  CROWDED      = 30–49
  DO NOT BUILD = 0–29
`;

        // Generate content
        let resultJsonString;
        try {
            resultJsonString = await generateBlueprint(prompt);
        } catch (aiError: any) {
            console.error("AI API call failed:", aiError.message, aiError.response?.data || aiError);
            return res.status(500).json({ error: "Failed to get a response from the AI. Please try again." });
        }

        let result;
        try {
            const cleaned = resultJsonString.replace(/```json|```/g, "").trim();
            result = JSON.parse(cleaned);
        } catch (e: any) {
            console.error("Failed to parse AI output as JSON:", resultJsonString);
            return res.status(500).json({ error: "AI failed to generate a valid JSON roast." });
        }

        // Basic validation
        if (!result.roast || typeof result.score !== 'number' || !result.verdict || !result.pivot) {
            console.error("Invalid roast schema:", result);
            return res.status(500).json({ error: "AI returned an invalid roast format." });
        }

        res.json({ success: true, roast: result });

    } catch (error: any) {
        console.error("Error in roast generation process:", error);
        res.status(500).json({ error: "An unexpected error occurred." });
    }
});

export default router;
