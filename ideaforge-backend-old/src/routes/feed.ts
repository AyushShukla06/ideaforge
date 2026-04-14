import express from 'express';
// import { requireAuth } from '../middleware/auth';
import { generateBlueprint } from '../services/ai';

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { skills, interests, budget_range, market_preference, previously_generated_ideas } = req.body;

        if (!skills || !interests || !budget_range || !market_preference) {
            return res.status(400).json({ error: "Missing required profile data." });
        }

        const prompt = `
WEEKLY FEED MODE — Active for /api/feed endpoint.

You receive a founder profile:
  - skills: ${skills.join(", ")}
  - interests: ${interests.join(", ")}
  - budget_range: "${budget_range}"
  - market_preference: "${market_preference}"
  - previously_generated_ideas: ${previously_generated_ideas && previously_generated_ideas.length ? previously_generated_ideas.join(", ") : "None"}

Your job: Generate exactly 3 pre-scored opportunity cards.
These are teasers, NOT full blueprints. Each card should create
enough intrigue to pull the user back into the app to generate
the full blueprint.

For each card output:
  - idea_name: Compelling, specific, founder-native name
  - tagline: One sentence, 12 words maximum
  - opportunity_score: Integer 0–100 (full calibration rules apply)
  - founder_fit_score: Integer 0–100 (based on their skills)
  - category: String (EdTech / FinTech / B2B SaaS / Consumer / etc.)
  - hook: EXACTLY one sentence explaining WHY this fits THIS specific
    founder better than most people. Name their skill explicitly.
    Example: "Your Python + FinTech background is a rare combination
    for this niche — fewer than 3% of founders match it."
  - trend_signal: One sentence about current market momentum.
    Must be specific (a named trend, not "this market is growing").
  - top_risk: One sentence naming the single biggest obstacle.
  - locked_sections: Always return ["competitor_analysis", "mvp_features", "validation_roadmap"] as locked/teaser.

Rules:
  1. Never repeat an idea the user has previously generated.
     Check against previously_generated_ideas array.

  2. At least one of the 3 cards must be outside their stated
     interest area — a surprise recommendation based purely on
     skill match. Label it: "Outside your interests but matched
     to your skills."

  3. Score honestly. Do NOT inflate to make the email feel
     exciting. A real 72/100 is more trustworthy than a fake 89/100.
     Inflated feed scores destroy the entire platform's credibility.

  4. If no ideas score above 55 for this user's profile, include
     a profile_gap_note field explaining exactly what skill or
     interest update would unlock higher-scoring opportunities.

Output format:
{
  "cards": [
    {
      "idea_name": "...",
      "tagline": "...",
      "opportunity_score": 74,
      "founder_fit_score": 88,
      "category": "B2B SaaS",
      "hook": "...",
      "trend_signal": "...",
      "top_risk": "...",
      "locked_sections": ["competitor_analysis", "mvp_features", "validation_roadmap"],
      "surprise_pick": false
    }
  ],
  "profile_gap_note": null
}
`;

        const resultJsonString = await generateBlueprint(prompt);

        let result;
        try {
            const cleaned = resultJsonString.replace(/```json|```/g, "").trim();
            result = JSON.parse(cleaned);
        } catch (e: any) {
            console.error("Failed to parse AI output as JSON:", resultJsonString);
            return res.status(500).json({ error: "AI failed to generate a valid JSON response." });
        }

        if (!result.cards || !Array.isArray(result.cards) || result.cards.length !== 3) {
            console.error("Invalid feed schema:", result);
            return res.status(500).json({ error: "AI returned an invalid feed format." });
        }

        res.json({ success: true, feed: result });

    } catch (error: any) {
        console.error("Error in feed generation process:", error);
        res.status(500).json({ error: "An unexpected error occurred." });
    }
});

export default router;
