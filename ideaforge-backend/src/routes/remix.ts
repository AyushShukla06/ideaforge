import express from 'express';
// import { requireAuth } from '@clerk/express'; // Keep commented out for easier dev
import { generateBlueprint } from '../services/ai';
import { supabase } from '../services/supabase';

const router = express.Router();

// Generates a remixed variation of an IdeaForge Blueprint
router.post("/", /* requireAuth, */ async (req, res) => {
    try {
        const { originalBlueprint, remixDimension, skills, interests, budget } = req.body;
        const userId = (req as any).auth?.userId;

        if (!originalBlueprint || !remixDimension) {
            return res.status(400).json({ error: "Missing required fields: originalBlueprint or remixDimension." });
        }

        // Construct the strictly controlled remix prompt
        const prompt = `
REMIX MODE — Active for /api/remix endpoint.

You receive:
  - original_idea: The full previously generated blueprint (JSON)
  - remix_type: One of: b2b | b2c | zero_budget | niche_down |
                global_market | flip_model | raise_budget | adjacent_problem
  - founder_profile: skills[], interests[], budget, market_preference

Your job: Generate a variation of the original idea applying the
requested remix dimension. This is NOT a full new generation —
it is a targeted transformation.

Rules:
  1. Keep everything strong from the original. Only change what
     the remix dimension explicitly requires.

  2. Recalculate ALL scores from scratch. A B2B remix of a consumer
     idea is a fundamentally different business with different
     competitors, pricing, and distribution.

  3. Replace the competitor list entirely for the new version.
     B2B and B2C have completely different competitive landscapes.

  4. Flag score improvements explicitly:
     "This B2B version scores 12 points higher because enterprise
     buyers have budget and students don't."

  5. Flag score declines explicitly:
     "Competition Edge drops because B2B EdTech has Cornerstone,
     LinkedIn Learning, and Degreed as entrenched players."

  6. Always end with: "Which version fits your life better?"
     followed by 3 honest questions that help the founder choose
     between the original and the remix.

Remix dimension instructions:

  b2b:
    Shift target audience from consumers to businesses.
    Adjust pricing to annual contracts or per-seat model.
    Change distribution to outbound sales or LinkedIn.
    Reframe problem for a business buyer with budget authority.

  b2c:
    Consumer-focused angle. Freemium or subscription pricing.
    Reframe problem for an individual user with limited budget.
    Distribution through content, SEO, or App Store.

  zero_budget:
    Redesign the MVP to require zero capital.
    No-code tools only. Service-first or consulting-led GTM.
    Founder as the product before building anything.

  niche_down:
    Find the most defensible sub-niche within the original market.
    The niche must be specific enough that the top 3 competitors
    in the original space don't serve it directly.

  global_market:
    Reposition for a different geography.
    Identify a market where the original's top competitors
    have weak presence or face local barriers.

  flip_model:
    Invert the business model entirely.
    Marketplace instead of SaaS. API instead of app.
    Service instead of software.

  raise_budget:
    Redesign assuming $50K+ capital available.
    VC-fundable version with aggressive growth trajectory.
    Enterprise sales, paid acquisition, hired team.

  adjacent_problem:
    Keep same skills and market but pivot to a related,
    potentially less crowded problem the founder is qualified for.

═══════════════════════════════════════════════════════════
ORIGINAL BLUEPRINT CONTEXT:
═══════════════════════════════════════════════════════════
${JSON.stringify(originalBlueprint, null, 2)}

═══════════════════════════════════════════════════════════
REMIX REQUEST:
═══════════════════════════════════════════════════════════
Dimension: "${remixDimension}"
Founder Skills: ${skills?.join(", ") || "Unknown"}
Founder Budget: ₹${budget || 0}

═══════════════════════════════════════════════════════════
JSON SCHEMA REQUIRED (YOUR ENTIRE RESPONSE MUST PARSE AS THIS JSON FORMAT EXACTLY NO OTHER TEXT):
═══════════════════════════════════════════════════════════
{
  "comparison": {
    "original_score": number,
    "remix_score": number,
    "score_delta": number,
    "summary_of_changes": "string",
    "choice_questions": ["string", "string", "string"]
  },
  "saturated_market_alert": {
    "is_saturated": boolean,
    "dominant_players": ["Name ($Scale)"],
    "suggested_pivot": "string"
  },
  "honest_assessment_banner": {
    "show": boolean,
    "primary_risk": "one-sentence summary of the single biggest problem"
  },
  "industry_tag": "string",
  "idea_name": "string",
  "tagline": "string",
  "opportunity_score": number,
  "founder_fit_percentage": number,
  "competition": {
    "level": "Low | Medium | High",
    "competitors": [
      { "name": "string", "what_they_do": "string", "scale": "string", "weakness": "string", "is_exploitable": boolean }
    ]
  },
  "executive_summary": "string",
  "problem_specifics": {
    "target_person": "string",
    "pain_moment": "string",
    "cost_quantified": "string",
    "why_current_fail": "string"
  },
  "monetization": {
    "model": "string",
    "pricing_logic": "string comparing to 2 competitors",
    "tiers": [{ "name": "string", "price_inr": number, "description": "string" }]
  },
  "validation_roadmap": [
    "Step 1: Talk to [X] real humans...",
    "Step 2: Build landing page...",
    "Step 3: Attempt pre-sale..."
  ],
  "builder_trap_warning": "string",
  "tech_stack": { "frontend": [], "backend": [], "database": [] },
  "sharper_angle": {
    "concept": "Instead of [broad idea], build [Specific Niche] + [Specific Customer]",
    "score": number,
    "reason": "string"
  }
}
`;
        // Generate content
        let blueprintJsonString;
        try {
            blueprintJsonString = await generateBlueprint(prompt);
        } catch (aiError: any) {
            console.error("AI API (Gemini/Groq) call failed:", aiError.message, aiError.response?.data || aiError);
            return res.status(500).json({ error: "Failed to get a response from the AI. Please try again." });
        }

        let blueprint;
        try {
            const cleaned = blueprintJsonString.replace(/```json|```/g, "").trim();
            blueprint = JSON.parse(cleaned);
        } catch (e: any) {
            console.error("Failed to parse AI output as JSON:", blueprintJsonString);
            return res.status(500).json({ error: "AI failed to generate a valid JSON blueprint." });
        }

        res.json({ success: true, blueprint });

    } catch (error: any) {
        console.error("Error in remix generation process:", error);
        res.status(500).json({ error: "An unexpected error occurred." });
    }
});

export default router;
