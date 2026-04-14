# IdeaForge AI 🚀

IdeaForge AI is a specialized platform tailored for founders, indie hackers, and builders who want to validate their startup ideas *before* writing a single line of code. It aggregates brutally honest AI critiques regarding market constraints, competition, monetization models, and founder-market fit.

## Architecture & Tech Stack

This project is separated into a `frontend` and a `backend`, making it highly modular and scalable.

### 🌐 Frontend (`ideaforge-frontend`)
- **Framework:** React 19 + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, Framer Motion for animations
- **Authentication:** Clerk SDK (`@clerk/clerk-react`)
- **Icons:** Lucide React

### ⚙️ Backend (`ideaforge-backend`)
- **Framework:** Node.js + Express
- **Language:** TypeScript
- **Database / Storage:** Supabase SDK (`@supabase/supabase-js`)
- **Authentication:** Clerk SDK (`@clerk/clerk-sdk-node`)
- **AI Engines:** Groq SDK & Google Gemini Generative AI

---

## 🛠️ Getting Started Locally

### 1. Prerequisites
- Node.js (v18 or higher recommended)
- `npm` or `yarn` installed

### 2. Configure Environment Variables

**Backend Configuration:**
Navigate to `ideaforge-backend` and copy the example file:
```bash
cd ideaforge-backend
cp .env.example .env
```
Fill in `.env` with your actual API keys for:
- Clerk (Secret & Publishable)
- Supabase (URL & Service Role Key)
- AI Providers (Gemini & Groq)

**Frontend Configuration:**
Navigate to `ideaforge-frontend` and copy the example file:
```bash
cd ../ideaforge-frontend
cp .env.example .env.local
```
Update `VITE_CLERK_PUBLISHABLE_KEY` and ensure `VITE_API_URL` points to your backend.

### 3. Installation & Running

You need to run both the frontend and backend servers to use the application fully.

**Terminal 1 (Backend):**
```bash
cd ideaforge-backend
npm install
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd ideaforge-frontend
npm install
npm run dev
```

The frontend will start on your local Vite port (usually `http://localhost:5173`) and connect to the backend running at `http://localhost:3000`.

## Features
- **Brutally Honest Validation:** Gets direct feedback ignoring hype words.
- **Competitor Analysis:** Identifies real, funded competitors in the suggested niche.
- **Monetization Blueprints:** Realistic ways to extract money from the selected demographic.
- **Next Steps:** Actionable insights to test the idea immediately with zero code.

## License
MIT
