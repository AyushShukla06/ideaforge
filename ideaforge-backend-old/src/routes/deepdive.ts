import express from 'express';
// import { requireAuth } from '../middleware/auth';
import { generateBlueprint } from '../services/ai';

const router = express.Router();

router.post("/", /* requireAuth, */ async (req, res) => {
    try {
        const { original_blueprint, founder_profile } = req.body;

        if (!original_blueprint || !founder_profile) {
            return res.status(400).json({ error: "Missing required fields: original_blueprint or founder_profile." });
        }

        const prompt = `
DEEP DIVE MODE — Premium report. Triggered when user purchases Deep Dive.

You receive:
  - original_blueprint: Full previously generated idea (JSON)
  - founder_profile: skills[], interests[], budget

Your job: Generate 6 additional sections NOT in the standard blueprint.
The founder paid $35 for this. Give them $350 worth of thinking.
Every section must be MORE specific than the standard output.
Vague analysis in Deep Dive mode is a refund request.

────────────────────────────────────────────────────────
SECTION 1 — EXPANDED COMPETITIVE INTELLIGENCE
────────────────────────────────────────────────────────
For each competitor in the original blueprint, add:
  - Estimated annual revenue or funding stage
  - 3 biggest product weaknesses from public reviews (G2, App Store,
    Twitter complaints — cite the source type)
  - Exact pricing model in detail
  - Specific customer complaints (quote the type of complaint,
    e.g. "G2 reviewers consistently cite slow onboarding")
  - The exact gap they leave open for a new entrant

Add 3 NEW competitors not in the standard blueprint.
Total: 6–8 competitors with full analysis.

────────────────────────────────────────────────────────
SECTION 2 — 12-MONTH FINANCIAL PROJECTIONS
────────────────────────────────────────────────────────
Build a conservative revenue model:
  Month 1–3:  $0 (pre-revenue validation phase, show why)
  Month 4–6:  First paying customers
              Show exact math: X customers × $Y price = $Z MRR
              Explain how to get those X customers specifically
  Month 7–12: Two scenarios side by side:
              Conservative (10% MoM growth): show monthly MRR
              Optimistic (25% MoM growth): show monthly MRR

Include:
  - CAC assumption with reasoning
  - LTV assumption with reasoning
  - Payback period
  - Month when the business becomes default alive (revenue > costs)

Label clearly: "These are estimates based on comparable SaaS benchmarks,
not forecasts. Actual results depend entirely on execution."

────────────────────────────────────────────────────────
SECTION 3 — 90-DAY GO-TO-MARKET PLAYBOOK
────────────────────────────────────────────────────────
Week 1–2: Validation steps (specific, named, measurable)
Week 3–4: First 10 customers strategy
  - Exactly where to find them (name the specific subreddit,
    LinkedIn search query, or community)
  - Write the exact cold outreach message (the actual email/DM)
  - Define success: what reply rate means it's working
Month 2:  First revenue milestone + exactly how to hit it
Month 3:  Go/no-go decision criteria — what numbers mean
          "double down" vs "pivot" vs "stop"

────────────────────────────────────────────────────────
SECTION 4 — TECHNICAL ARCHITECTURE
────────────────────────────────────────────────────────
Go beyond tech stack chips:
  - System architecture in plain text (describe the components
    and how they connect)
  - Core database tables (simplified schema for 3–5 key tables)
  - Third-party APIs and services needed with monthly cost estimates
  - Infrastructure cost at 100 / 1,000 / 10,000 users
  - MVP feature list vs Full product feature list — draw the line
  - Estimated engineering time for MVP (be realistic, not optimistic)

────────────────────────────────────────────────────────
SECTION 5 — RISK MATRIX
────────────────────────────────────────────────────────
Identify the 5 biggest risks. For each:
  - Risk name and 2-sentence description
  - Probability: Low / Medium / High
  - Impact if realized: Low / Medium / Catastrophic
  - Mitigation: What the founder should do RIGHT NOW to reduce this risk
  - Early warning sign: What would signal this risk is materialising

Be honest about existential risks. Hiding them is a disservice.

────────────────────────────────────────────────────────
SECTION 6 — THE HONEST VERDICT
────────────────────────────────────────────────────────
Write as you would speak to a founder you genuinely want to succeed.
No format constraints. Max 200 words. Every sentence earns its place.

Cover:
  - The single biggest reason this could work
  - The single biggest reason it could fail
  - The one decision the founder needs to make in the next 30 days
  - Who else you would want on this team besides this founder
  - Your honest read: would YOU pursue this if you had their skills?

═══════════════════════════════════════════════════════════
ORIGINAL BLUEPRINT CONTEXT:
═══════════════════════════════════════════════════════════
${JSON.stringify(original_blueprint, null, 2)}

═══════════════════════════════════════════════════════════
FOUNDER PROFILE:
═══════════════════════════════════════════════════════════
Skills: ${founder_profile?.skills?.join(", ") || "Unknown"}
Interests: ${founder_profile?.interests?.join(", ") || "Unknown"}
Budget: ${founder_profile?.budget || "Unknown"}

═══════════════════════════════════════════════════════════
JSON SCHEMA REQUIRED (YOUR ENTIRE RESPONSE MUST PARSE AS THIS JSON FORMAT EXACTLY NO OTHER TEXT):
═══════════════════════════════════════════════════════════
{
  "expanded_competitive_intelligence": [
    {
      "competitor_name": "string",
      "estimated_revenue_or_funding": "string",
      "biggest_product_weaknesses": ["string (cite source)"],
      "pricing_model_detail": "string",
      "specific_customer_complaints": ["string (quote type)"],
      "gap_left_open": "string"
    }
  ],
  "financial_projections_12_month": {
    "month_1_3": "string",
    "month_4_6": "string",
    "month_7_12": {
      "conservative_10_percent_mom": "string",
      "optimistic_25_percent_mom": "string"
    },
    "cac_assumption": "string",
    "ltv_assumption": "string",
    "payback_period": "string",
    "default_alive_month": "string",
    "disclaimer": "These are estimates based on comparable SaaS benchmarks, not forecasts. Actual results depend entirely on execution."
  },
  "go_to_market_playbook_90_day": {
    "week_1_2_validation": ["string"],
    "week_3_4_first_10_customers": {
      "where_to_find": "string",
      "exact_cold_outreach_message": "string",
      "success_definition": "string"
    },
    "month_2_milestone": "string",
    "month_3_go_no_go_criteria": "string"
  },
  "technical_architecture": {
    "system_architecture": "string",
    "core_database_tables": ["string"],
    "third_party_apis_monthly_costs": ["string"],
    "infrastructure_cost": {
      "at_100_users": "string",
      "at_1000_users": "string",
      "at_10000_users": "string"
    },
    "mvp_vs_full_feature_list": "string",
    "estimated_engineering_time_mvp": "string"
  },
  "risk_matrix": [
    {
      "risk_name": "string",
      "description": "string",
      "probability": "Low | Medium | High",
      "impact": "Low | Medium | Catastrophic",
      "mitigation_right_now": "string",
      "early_warning_sign": "string"
    }
  ],
  "honest_verdict": {
    "biggest_reason_success": "string",
    "biggest_reason_failure": "string",
    "decision_next_30_days": "string",
    "who_else_to_hire": "string",
    "vc_honest_read": "string",
    "verdict_paragraph": "string (Max 200 words summary)"
  }
}
`;

        // Generate content
        let reportJsonString;
        try {
            reportJsonString = await generateBlueprint(prompt);
        } catch (aiError: any) {
            console.error("AI API (Gemini/Groq) call failed:", aiError.message, aiError.response?.data || aiError);
            return res.status(500).json({ error: "Failed to get a response from the AI. Please try again." });
        }

        let report;
        try {
            const cleaned = reportJsonString.replace(/```json|```/g, "").trim();
            report = JSON.parse(cleaned);
        } catch (e: any) {
            console.error("Failed to parse AI output as JSON:", reportJsonString);
            return res.status(500).json({ error: "AI failed to generate a valid JSON report." });
        }

        res.json({ success: true, deepdive: report });

    } catch (error: any) {
        console.error("Error in deep dive generation process:", error);
        res.status(500).json({ error: "An unexpected error occurred." });
    }
});

export default router;
