import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "placeholder";

if (!process.env.SUPABASE_URL || process.env.SUPABASE_URL === 'YOUR_SUPABASE_PROJECT_URL_HERE') {
    console.warn("Missing or invalid SUPABASE_URL. Database operations will fail or be skipped.");
}

// Ensure the URL is valid HTTP/HTTPS to prevent crash from supabase-js
export const supabase = createClient(
    supabaseUrl.startsWith("http") ? supabaseUrl : "https://placeholder.supabase.co",
    supabaseKey
);
