import { GoogleGenerativeAI } from "@google/generative-ai";
import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const geminiApiKey = process.env.GEMINI_API_KEY || "";
const groqApiKey = process.env.GROQ_API_KEY || "";

const genAI = new GoogleGenerativeAI(geminiApiKey);
const groq = new Groq({ apiKey: groqApiKey });

/**
 * Generates an IdeaForge Blueprint using Gemini with a fallback to Groq
 */
export async function generateBlueprint(prompt: string): Promise<string> {
    try {
        console.log("Attempting generation with Gemini...");
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        if (!text) {
            throw new Error("Gemini returned empty response");
        }
        return text;
    } catch (error: any) {
        console.error("GEMINI FAILED:", error);
        console.warn("Gemini generation failed, falling back to Groq LLaMA 3...", error?.message || error);

        try {
            const chatCompletion = await groq.chat.completions.create({
                messages: [
                    {
                        role: "system",
                        content: "You are the brutally honest AI engine behind IdeaForge AI. You are a reality check engine, not a hype machine. Follow the 10 behavioral rules provided in the prompt strictly. Your output must be valid JSON.",
                    },
                    {
                        role: "user",
                        content: prompt,
                    },
                ],
                model: "llama-3.3-70b-versatile", // Use active Groq model
                temperature: 0.7,
            });

            const content = chatCompletion.choices[0]?.message?.content;
            if (!content) {
                throw new Error("Groq returned empty response");
            }

            return content;
        } catch (groqError: any) {
            console.error("Both Gemini and Groq generations failed.", groqError?.message || groqError);
            throw new Error("Failed to generate blueprint from all AI providers.");
        }
    }
}
