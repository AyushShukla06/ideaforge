import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";

import { requireAuth } from "./middleware/auth";
import { generateBlueprint } from "./services/ai";
import { supabase } from "./services/supabase";

import generateRouter from "./routes/generate";
import remixRouter from "./routes/remix";
import roastRouter from "./routes/roast";
import feedRouter from "./routes/feed";
import deepdiveRouter from "./routes/deepdive";
import sprintRouter from "./routes/sprint";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json());

// Root route so the browser doesn't show "Cannot GET /"
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>IdeaForge API Tester</title>
        <style>
            body { background-color: #060D0F; color: #10B981; font-family: monospace; padding: 40px; }
            .container { max-width: 800px; margin: 0 auto; background: rgba(16,185,129,0.06); padding: 30px; border-radius: 12px; border: 1px solid rgba(16,185,129,0.2); }
            h1 { color: #2DD4BF; border-bottom: 1px solid rgba(45, 212, 191, 0.3); padding-bottom: 10px; }
            .input-group { margin-bottom: 15px; }
            label { display: block; margin-bottom: 5px; color: #9CA3AF; }
            input { width: 100%; padding: 10px; background: rgba(0,0,0,0.5); border: 1px solid #10B981; color: white; border-radius: 6px; }
            button { background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; border: none; padding: 12px 24px; font-weight: bold; border-radius: 6px; cursor: pointer; width: 100%; margin-top: 10px; }
            button:hover { opacity: 0.9; box-shadow: 0 0 15px rgba(16,185,129,0.4); }
            #output { margin-top: 20px; background: #000; padding: 20px; border-radius: 6px; border: 1px solid #334155; height: 400px; overflow-y: scroll; white-space: pre-wrap; font-size: 14px; color: #FCD34D; }
            .loading { color: #10B981; animation: pulse 1s infinite; }
            @keyframes pulse { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }
        </style>
      </head>
      <body>
        <div class="container">
            <h1>IdeaForge Generation API</h1>
            <p>Send a test payload to your local backend to see the AI generate a JSON blueprint.</p>
            
            <div class="input-group">
                <label>Skills (comma separated)</label>
                <input id="skills" value="JavaScript, Product Design, Marketing" />
            </div>
            <div class="input-group">
                <label>Interests</label>
                <input id="interests" value="AI, Creator Economy, Note-taking" />
            </div>
            <div class="input-group">
                <label>Target Audience</label>
                <input id="audience" value="Indie Hackers & YouTube Creators" />
            </div>
            <div class="input-group">
                <label>Budget</label>
                <input id="budget" value="$0 to Bootstrap" />
            </div>
            <div class="input-group">
                <label>Time Commitment</label>
                <input id="time" value="20 hours / week" />
            </div>
            <div class="input-group">
                <label>Revenue Urgency</label>
                <input id="revenue" value="Cash flow needed in 2 months" />
            </div>
            
            <button id="generateBtn">🚀 Generate Startup Blueprint</button>
            
            <div id="output">JSON output will appear here...</div>
        </div>

        <script>
            document.getElementById('generateBtn').addEventListener('click', async function() {
                const output = document.getElementById('output');
                output.innerHTML = '<span class="loading">Forging your blueprint via Groq/Gemini... this may take 15 seconds...</span>';
                
                try {
                    const reqBody = {
                        skills: document.getElementById('skills').value.split(',').map(s => s.trim()),
                        interests: document.getElementById('interests').value.split(',').map(s => s.trim()),
                        audience: document.getElementById('audience').value,
                        budget: document.getElementById('budget').value,
                        timeCommitment: document.getElementById('time').value,
                        revenueUrgency: document.getElementById('revenue').value
                    };

                    const response = await fetch('/api/generate', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(reqBody)
                    });
                    
                    const data = await response.json();
                    
                    if (!response.ok) {
                        output.innerHTML = '<span style="color: #EF4444">Error: ' + JSON.stringify(data, null, 2) + '</span>';
                    } else {
                        output.innerHTML = JSON.stringify(data, null, 2);
                    }
                } catch (e) {
                    output.innerHTML = '<span style="color: #EF4444">Network Failure: ' + e.message + '</span>';
                }
            });
        </script>
      </body>
    </html>
  `);
});

// Public health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "IdeaForge AI Backend is running.",
    services: {
      supabase: !!process.env.SUPABASE_URL,
      clerk: !!process.env.CLERK_SECRET_KEY,
      gemini: !!process.env.GEMINI_API_KEY,
      groq: !!process.env.GROQ_API_KEY
    }
  });
});

app.use("/api/generate", generateRouter);
app.use("/api/remix", remixRouter);
app.use("/api/roast", roastRouter);
app.use("/api/feed", feedRouter);
app.use("/api/deepdive", deepdiveRouter);
app.use("/api/sprint", sprintRouter);

// Protected route example
app.get("/api/user/ideas", requireAuth, async (req, res) => {
  try {
    const userId = (req as any).auth?.userId;
    // Example: const { data, error } = await supabase.from("ideas").select("*").eq("user_id", userId);
    res.json({ message: `Fetching ideas for user ${userId}`, ideas: [] });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(port, () => {
  console.log(`IdeaForge AI Backend running on port ${port}`);
});
