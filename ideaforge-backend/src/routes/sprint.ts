import express from 'express';
// import { requireAuth } from '../middleware/auth';
import { generateBlueprint } from '../services/ai';

const router = express.Router();

router.post("/", /* requireAuth, */ async (req, res) => {
    try {
        const { original_blueprint, founder_profile, start_date } = req.body;

        if (!original_blueprint || !founder_profile || !start_date) {
            return res.status(400).json({ error: "Missing required fields: original_blueprint, founder_profile, or start_date." });
        }

        const prompt = `
VALIDATION SPRINT MODE — 30-day structured program.

You receive:
  - original_blueprint: Full idea (JSON)
  - founder_profile: skills[], time_commitment (weekends/part-time/full-time)
  - start_date: ISO date string (today)

Your job: Generate a 30-day day-by-day validation program.
Every task must be specific to THIS idea and THIS founder's skills.
Generic tasks are a refund request.

For each day entry:
  - day: integer (1–30)
  - title: 5 words max
  - time_required: realistic estimate ("20 minutes" / "1 hour" / "2 hours")
    MAX 90 minutes per day — founder likely has a full-time job
  - task: Specific, actionable. NOT "research competitors."
    CORRECT: "Go to G2.com, search [specific category], filter by
    reviews from last 6 months, read the 1-star reviews, copy the
    5 most common complaints into your notes."
  - success_condition: Measurable pass/fail
    CORRECT: "You spoke to at least 2 real people. Not friends."
  - failure_response: What to do if they fail the success condition.
    CORRECT: "Do not move to Day 4. Repeat Day 3 with a different
    outreach approach. Alternative: [specific alternative here]"
  - is_milestone: boolean (true for Days 7, 14, 21, 30)

WEEK 1 GOAL: Validate the problem is real for real people.
  Days 1–7: Customer discovery ONLY. Zero building.
  Day 1: List exactly where to find 10 target customers for THIS idea
         (specific subreddit, LinkedIn search, community)
  Day 2–4: Outreach messages — write the exact message
  Day 5–6: Discovery calls — provide the exact call script
  Day 7: MILESTONE — did 3+ people confirm the pain?
    PASS: Proceed to Week 2.
    FAIL: STOP. Output a specific pivot suggestion before Week 2.
          Do not let the founder waste 3 more weeks on wrong problem.

WEEK 2 GOAL: Validate solution concept resonates.
  Days 8–14: Landing page + concept testing
  Day 8: Build landing page — specify exact tool based on founder
         tech comfort (Framer for technical, Carrd for non-technical)
  Day 9: Write landing page copy — provide the actual headline
         and subheadline for THIS specific idea
  Day 10–11: Drive 100 cold visitors — specify exact channels
  Day 12–13: Analyse conversion
  Day 14: MILESTONE — did 5%+ of visitors sign up?
    PASS: Proceed to Week 3.
    FAIL: Provide specific diagnosis (messaging issue vs audience issue
          vs offer issue) + fix for each.

WEEK 3 GOAL: Validate willingness to pay.
  Days 15–21: Pre-sale attempt
  Day 15: Set pre-sale price — explain specifically how to choose
           it for this idea
  Day 16–18: Ask 10 contacts for money — write the exact ask message
  Day 19–20: Handle objections — provide specific response scripts
  Day 21: MILESTONE — did 1+ person pay or make a firm commitment?
    PASS: You have a business. Proceed to Week 4.
    FAIL: Diagnosis + 3 specific pivot options with estimated scores.

WEEK 4 GOAL: Build the minimum sellable product.
  Days 22–28: Build only what you need to deliver to first customer
  Day 29: Deliver to first customer
  Day 30: FINAL VERDICT
    Provide honest go/no-go assessment based on what actually happened.
    Specific criteria: what happened in Weeks 1–3, what it means,
    what the founder should do next.

═══════════════════════════════════════════════════════════
ORIGINAL BLUEPRINT CONTEXT:
═══════════════════════════════════════════════════════════
${JSON.stringify(original_blueprint, null, 2)}

═══════════════════════════════════════════════════════════
FOUNDER PROFILE:
═══════════════════════════════════════════════════════════
Skills: ${founder_profile?.skills?.join(", ") || "Unknown"}
Time Commitment: ${founder_profile?.time_commitment || "Unknown"}
Start Date: ${start_date}

═══════════════════════════════════════════════════════════
OUTPUT FORMAT: JSON array of 30 day objects + a sprint_summary object:
(YOUR ENTIRE RESPONSE MUST PARSE AS THIS JSON FORMAT EXACTLY NO OTHER TEXT):
═══════════════════════════════════════════════════════════
{
  "sprint_summary": {
    "idea_name": "...",
    "week1_goal": "...",
    "week2_goal": "...",
    "week3_goal": "...",
    "week4_goal": "...",
    "critical_assumption": "The single most important thing to validate",
    "builder_trap_warning": true
  },
  "days": [
    {
      "day": 1,
      "title": "Build Customer List",
      "time_required": "1 hour",
      "task": "...",
      "success_condition": "...",
      "failure_response": "...",
      "is_milestone": false
    }
  ]
}
`;

        // Generate content
        let reportJsonString;
        try {
            reportJsonString = await generateBlueprint(prompt);
        } catch (aiError: any) {
            console.error("AI API call failed:", aiError.message, aiError.response?.data || aiError);
            return res.status(500).json({ error: "Failed to get a response from the AI." });
        }

        let report;
        try {
            const cleaned = reportJsonString.replace(/```json|```/g, "").trim();
            report = JSON.parse(cleaned);
        } catch (e: any) {
            console.error("Failed to parse AI output as JSON:", reportJsonString);
            return res.status(500).json({ error: "AI failed to generate a valid JSON sprint." });
        }

        res.json({ success: true, sprint: report });

    } catch (error: any) {
        console.error("Error in sprint generation process:", error);
        res.status(500).json({ error: "An unexpected error occurred." });
    }
});

export default router;
