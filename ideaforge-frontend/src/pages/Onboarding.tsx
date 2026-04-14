import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    ChevronRight, 
    ChevronLeft, 
    Check, 
    Sparkles, 
    Briefcase, 
    Clock, 
    Target,
    Loader2,
    X
} from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { MultiTagInput } from '../components/ui/MultiTagInput';
import GenerationLoader from '../components/ui/GenerationLoader';

const SKILL_TEMPLATES = [
    { label: "Developer 💻", skills: ["React", "TypeScript", "Node.js", "Python", "PostgreSQL"] },
    { label: "Marketer 📢", skills: ["SEO", "Content Strategy", "Google Ads", "Social Media", "Copywriting"] },
    { label: "Domain Expert 🏭", skills: ["Supply Chain", "Healthcare", "Legal", "Finance", "Real Estate"] },
    { label: "Non-Technical 🤝", skills: ["Project Management", "Sales", "Customer Success", "Strategic Planning", "Networking"] }
];

const SUGGESTED_SKILLS = {
    Technical: ["Machine Learning", "AWS", "Docker", "Swift", "Rust", "Go"],
    Business: ["Unit Economics", "GTM Strategy", "B2B Sales", "Fundraising", "Ops"],
    Creative: ["UI/UX Design", "Figma", "Video Editing", "3D Modeling", "Branding"],
    Domain: ["FinTech", "HealthTech", "Logistics", "EdTech", "CleanTech"]
};

const TRENDING_INTERESTS = ["AI Tools", "FinTech", "EdTech", "Health", "B2B SaaS", "Developer Tools", "Creator Economy", "E-commerce"];

export default function Onboarding() {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isGenerating, setIsGenerating] = useState(false);

    // Step 1 State
    const [skills, setSkills] = useState<string[]>([]);
    const [interests, setInterests] = useState<string[]>([]);

    // Step 2 State
    const [budget, setBudget] = useState<string>('');
    const [timeCommitment, setTimeCommitment] = useState<string>('');
    const [market, setMarket] = useState<string>('');

    const [error, setError] = useState<string | null>(null);

    const nextStep = () => setStep(s => Math.min(s + 1, 3));
    const prevStep = () => setStep(s => Math.max(s - 1, 1));

    const isStep1Valid = skills.length > 0 && interests.length > 0;
    const isStep2Valid = budget && timeCommitment && market;

    const handleFinish = async () => {
        setIsGenerating(true);
        setError(null);

        const payload = {
            skills,
            interests,
            targetAudience: market,
            budget,
            timeCommitment,
            revenueUrgency: 'Medium'
        };

        console.log('Generate payload:', JSON.stringify(payload));

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/generate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Generation failed');
            }
            
            const data = await response.json();
            
            // Extract ID based on potential shapes mentioned by user
            const ideaId = data.id || data.blueprint?.id || (data.data && (data.data.id || data.data.blueprint?.id));

            if (!ideaId) {
                throw new Error("Could not find idea ID in response.");
            }

            // Save the blueprint data to session storage so IdeaDetail can load it 
            // (since there is no persistent DB yet)
            sessionStorage.setItem(`blueprint-${ideaId}`, JSON.stringify(data.blueprint));

            // Save founder profile as requested
            localStorage.setItem('ideaforge_founder_profile', JSON.stringify(payload));
            localStorage.setItem('ideaforge_onboarding_complete', 'true');
            
            // Navigate to idea detail
            navigate(`/idea/${ideaId}`);
        } catch (error: any) {
            console.error(error);
            setError(error.message || 'An unexpected error occurred. Please try again.');
            setIsGenerating(false);
        }
    };

    if (isGenerating) {
        return <GenerationLoader />;
    }

    return (
        <div className="min-h-screen bg-[#060D0F] text-white flex flex-col items-center py-12 px-6 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-900/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-900/10 rounded-full blur-[120px]" />

            {/* Progress Bar */}
            <div className="w-full max-w-2xl mb-16 relative z-10">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-emerald-500 font-bold text-sm tracking-widest uppercase">Step {step} of 3</span>
                    <span className="text-gray-500 text-sm font-medium">
                        {step === 1 ? "Profile" : step === 2 ? "Resources" : "Review"}
                    </span>
                </div>
                <div className="flex items-center gap-0 w-full">
                    {[1, 2, 3].map((i) => (
                        <React.Fragment key={i}>
                            <motion.div 
                                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold z-10 transition-colors duration-300 ${
                                    step > i ? "bg-emerald-500 border-emerald-500" : 
                                    step === i ? "border-emerald-500 bg-[#060D0F] text-emerald-500" : 
                                    "border-gray-800 text-gray-700"
                                }`}
                                animate={step === i ? { scale: [1, 1.1, 1] } : {}}
                            >
                                {step > i ? <Check className="w-5 h-5 text-white" /> : i}
                            </motion.div>
                            {i < 3 && (
                                <div className="flex-1 h-[2px] bg-gray-800 relative">
                                    <motion.div 
                                        className="absolute left-0 top-0 h-full bg-emerald-500"
                                        initial={{ width: "0%" }}
                                        animate={{ width: step > i ? "100%" : "0%" }}
                                        transition={{ duration: 0.5 }}
                                    />
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            <div className="w-full max-w-3xl relative z-10">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-10"
                        >
                            <div className="text-center space-y-4">
                                <h1 className="text-4xl md:text-5xl font-black tracking-tight italic">What skills do you bring?</h1>
                                <p className="text-gray-400 text-lg max-w-xl mx-auto font-medium">
                                    Be specific — the more accurate your skills, the better your ideas will match your abilities.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <label className="text-sm font-bold text-emerald-500 uppercase tracking-widest">Quick-start Templates</label>
                                <div className="flex flex-wrap gap-3">
                                    {SKILL_TEMPLATES.map((t) => (
                                        <button
                                            key={t.label}
                                            onClick={() => setSkills(prev => Array.from(new Set([...prev, ...t.skills])))}
                                            className="px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 hover:border-emerald-500/50 transition-all font-medium text-sm flex items-center gap-2"
                                        >
                                            {t.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <MultiTagInput 
                                label="Core Mastery & Expertise"
                                placeholder="Press Enter to add skill..."
                                tags={skills}
                                onChange={setSkills}
                            />

                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <label className="text-sm font-bold text-gray-500 uppercase tracking-widest">Suggested Skills</label>
                                    <div className="space-y-6">
                                        {Object.entries(SUGGESTED_SKILLS).map(([cat, sug]) => (
                                            <div key={cat} className="space-y-3">
                                                <h4 className="text-xs font-bold text-gray-600 uppercase tracking-widest">{cat}</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {sug.map(s => (
                                                        <button 
                                                            key={s} 
                                                            onClick={() => setSkills(prev => prev.includes(s) ? prev : [...prev, s])}
                                                            className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 hover:border-emerald-400/30 hover:bg-emerald-400/5 transition-all text-gray-400 hover:text-emerald-400"
                                                        >
                                                            {s}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <MultiTagInput 
                                    label="Industries or problems that interest you?"
                                    placeholder="Press Enter to add interest..."
                                    tags={interests}
                                    onChange={setInterests}
                                />

                                <div className="space-y-4">
                                    <label className="text-sm font-bold text-gray-500 uppercase tracking-widest">Trending Domains</label>
                                    <div className="flex flex-wrap gap-2">
                                        {TRENDING_INTERESTS.map(t => (
                                            <button 
                                                key={t} 
                                                onClick={() => setInterests(prev => prev.includes(t) ? prev : [...prev, t])}
                                                className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 hover:border-emerald-400/30 hover:bg-emerald-400/5 transition-all text-gray-400 hover:text-emerald-400 font-bold"
                                            >
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-10 flex justify-end">
                                <Button 
                                    onClick={nextStep} 
                                    disabled={!isStep1Valid}
                                    className="h-14 px-10 text-lg rounded-2xl shadow-xl shadow-emerald-500/20 group"
                                >
                                    Continue <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-12"
                        >
                            <div className="text-center space-y-4">
                                <h1 className="text-4xl md:text-5xl font-black tracking-tight italic text-emerald-50">What are you working with?</h1>
                                <p className="text-gray-400 text-lg max-w-xl mx-auto font-medium">
                                    Configure your constraints to narrow down the market opportunity.
                                </p>
                            </div>

                            <div className="space-y-10">
                                {/* Budget */}
                                <div className="space-y-4">
                                    <label className="text-sm font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                                        <Briefcase className="w-4 h-4" /> Available Budget
                                    </label>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {[
                                            { id: 'zero', label: '💸 Zero-budget', sub: 'Pure bootstrap' },
                                            { id: 'small', label: '💰 Small ($100-$500)', sub: 'Domain & SaaS costs' },
                                            { id: 'funded', label: '🚀 Funded ($1K+)', sub: 'Serious runway' }
                                        ].map(b => (
                                            <Card 
                                                key={b.id}
                                                onClick={() => setBudget(b.id)}
                                                className={`cursor-pointer transition-all border-2 rounded-2xl hover:scale-[1.02] ${
                                                    budget === b.id 
                                                    ? "border-emerald-500 bg-emerald-500/10 shadow-lg shadow-emerald-500/10" 
                                                    : "border-white/5 bg-white/[0.02] hover:border-white/20"
                                                }`}
                                            >
                                                <CardContent className="p-6 text-center space-y-2">
                                                    <div className={`font-bold transition-colors ${budget === b.id ? "text-emerald-400" : "text-white"}`}>{b.label}</div>
                                                    <div className="text-xs text-gray-500 font-medium">{b.sub}</div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>

                                {/* Time */}
                                <div className="space-y-4">
                                    <label className="text-sm font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                                        <Clock className="w-4 h-4" /> Time Commitment
                                    </label>
                                    <div className="bg-white/[0.03] p-1.5 rounded-2xl flex border border-white/5">
                                        {['Weekends only', 'Part-time', 'Full-time'].map(t => (
                                            <button
                                                key={t}
                                                onClick={() => setTimeCommitment(t)}
                                                className={`flex-1 py-3 rounded-xl font-bold transition-all text-sm ${
                                                    timeCommitment === t 
                                                    ? "bg-emerald-500 text-white shadow-lg" 
                                                    : "text-gray-500 hover:text-gray-300"
                                                }`}
                                            >
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Market */}
                                <div className="space-y-4">
                                    <label className="text-sm font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                                        <Target className="w-4 h-4" /> Target Market
                                    </label>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {[
                                            { id: 'b2b', label: '🏢 Businesses (B2B)' },
                                            { id: 'b2c', label: '👤 Consumers (B2C)' },
                                            { id: 'both', label: '🌐 Both' }
                                        ].map(m => (
                                            <Card 
                                                key={m.id}
                                                onClick={() => setMarket(m.id)}
                                                className={`cursor-pointer transition-all border-2 rounded-2xl hover:scale-[1.02] ${
                                                    market === m.id 
                                                    ? "border-emerald-500 bg-emerald-500/10 shadow-lg shadow-emerald-500/10" 
                                                    : "border-white/5 bg-white/[0.02] hover:border-white/20"
                                                }`}
                                            >
                                                <CardContent className="p-6 text-center font-bold">
                                                    <span className={market === m.id ? "text-emerald-400" : "text-white"}>{m.label}</span>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-10 flex justify-between">
                                <Button variant="outline" onClick={prevStep} className="h-14 px-8 border-gray-800 hover:bg-white/5">
                                    <ChevronLeft className="mr-2 w-5 h-5" /> Back
                                </Button>
                                <Button 
                                    onClick={nextStep} 
                                    disabled={!isStep2Valid}
                                    className="h-14 px-10 text-lg rounded-2xl shadow-xl shadow-emerald-500/20 group"
                                >
                                    Continue <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-12"
                        >
                            <div className="text-center space-y-4">
                                <h1 className="text-4xl md:text-5xl font-black tracking-tight italic text-white flex items-center justify-center gap-4">
                                    <Sparkles className="w-8 h-8 text-emerald-400" />
                                    Your founder profile is ready.
                                </h1>
                                <p className="text-gray-400 text-lg max-w-xl mx-auto font-medium">
                                    Here's what we're about to generate for you:
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 gap-10">
                                {/* Summary Card */}
                                <Card className="bg-surface/30 glass-effect border-emerald-500/20 rounded-3xl overflow-hidden relative">
                                    <div className="absolute top-4 right-4 group">
                                        <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 font-black italic px-3 py-1 scale-110">
                                            PROFILE COMPLETE ✓
                                        </Badge>
                                    </div>
                                    <CardContent className="pt-12 p-8 space-y-6">
                                        <div className="space-y-3">
                                            <h4 className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black">Expertise</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {skills.map(s => <Badge key={s} className="bg-emerald-500 text-white font-bold">{s}</Badge>)}
                                            </div>
                                        </div>
                                        <div className="space-y-3 pt-4 border-t border-white/5">
                                            <h4 className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black">Interests</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {interests.map(i => <Badge key={i} variant="outline" className="border-emerald-500/30 text-emerald-400 font-bold">{i}</Badge>)}
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/5">
                                            <div>
                                                <h4 className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black mb-2">Budget</h4>
                                                <div className="text-white font-bold text-sm uppercase">{budget}</div>
                                            </div>
                                            <div>
                                                <h4 className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black mb-2">Time</h4>
                                                <div className="text-white font-bold text-sm uppercase">{timeCommitment}</div>
                                            </div>
                                            <div>
                                                <h4 className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black mb-2">Target</h4>
                                                <div className="text-white font-bold text-sm uppercase">{market}</div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Shimmer Preview */}
                                <div className="space-y-4">
                                    {[
                                        "Opportunity Score", 
                                        "Problem Statement", 
                                        "MVP Features", 
                                        "Tech Stack", 
                                        "Competitor Analysis", 
                                        "Validation Roadmap"
                                    ].map((label, idx) => (
                                        <div key={label} className="space-y-2">
                                            <span className="text-[10px] uppercase tracking-widest text-emerald-500/50 font-bold">{label}</span>
                                            <div 
                                                className="h-8 bg-white/[0.03] rounded-lg border border-white/5 relative overflow-hidden"
                                                style={{ animationDelay: `${idx * 150}ms` }}
                                            >
                                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/5 to-transparent animate-shimmer" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-8 space-y-6">
                                {error && (
                                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-bold flex items-center gap-2">
                                        <X className="w-4 h-4" /> {error}
                                    </div>
                                )}
                                <Button 
                                    onClick={handleFinish}
                                    disabled={isGenerating}
                                    className="w-full h-16 text-xl rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-400 font-black tracking-tight shadow-2xl shadow-emerald-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all"
                                >
                                    {isGenerating ? (
                                        <>Generating <Loader2 className="ml-3 w-6 h-6 animate-spin" /></>
                                    ) : (
                                        <>✦ Forge My First Idea →</>
                                    )}
                                </Button>
                                <Button 
                                    variant="ghost" 
                                    onClick={prevStep} 
                                    disabled={isGenerating}
                                    className="w-full text-gray-500 hover:text-white"
                                >
                                    Review Selections
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes shimmer {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
                .animate-shimmer {
                    animation: shimmer 2s infinite;
                }
            `}} />
        </div>
    );
}
