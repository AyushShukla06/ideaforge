import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MultiTagInput } from '../components/ui/MultiTagInput';
import { Select } from '../components/ui/Select';
import { Slider } from '../components/ui/Slider';
import { Input } from '../components/ui/Input';
import { Sparkles, ArrowRight, AlertCircle } from 'lucide-react';
import GenerationLoader from '../components/ui/GenerationLoader';

export default function GenerateIdea() {
    const navigate = useNavigate();
    const [skills, setSkills] = useState<string[]>(['React', 'TypeScript', 'Node.js']);
    const [interests, setInterests] = useState<string[]>(['SaaS', 'AI', 'Developer Tools']);
    const [budget, setBudget] = useState(1000);
    const [industry, setIndustry] = useState('b2b-saas');
    const [timeframe, setTimeframe] = useState('weeks');
    const [audience, setAudience] = useState('');

    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [generatedId, setGeneratedId] = useState<string | null>(null);

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsGenerating(true);
        setError(null);

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/generate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    skills,
                    interests,
                    audience: audience || 'General Users',
                    budget,
                    timeCommitment: timeframe,
                    revenueUrgency: 'Medium' // Default or add field if needed
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to generate idea');
            }

            const data = await response.json();

            // Generate a readable slug
            const createSlug = (name: string) => {
                if (!name) return "idea";
                return name
                    .toLowerCase()
                    .replace(/[^a-z0-9\s-]/g, "")
                    .replace(/\s+/g, "-")
                    .replace(/-+/g, "-")
                    .slice(0, 60);
            };

            // Store both the original ID and the slug
            const originalId = `new-${Date.now()}`;
            const slug = createSlug(data.blueprint?.idea_name);
            const shortId = originalId.slice(-8);
            const routeSlug = `${slug}-${shortId}`;

            // We store using the routeSlug to make it directly compatible, as requested.
            // (Extracting the shortId in IdeaDetail is also implemented).
            sessionStorage.setItem(`blueprint-${routeSlug}`, JSON.stringify(data.blueprint));
            setGeneratedId(routeSlug);
            setIsGenerating(false);
        } catch (err: any) {
            console.error('Generation Error:', err);
            setError(err.message || 'An unexpected error occurred. Please try again.');
            setIsGenerating(false);
        }
    };

    if (isGenerating) {
        return <GenerationLoader />;
    }

    if (generatedId) {
        return (
            <div className="p-6 md:p-12 max-w-4xl mx-auto flex flex-col items-center min-h-[60vh] justify-center">
                <div className="text-center mb-10 w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="inline-flex items-center justify-center p-5 bg-primary/10 rounded-3xl mb-8 border border-primary/20">
                        <Sparkles className="w-10 h-10 text-primary" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-6 italic tracking-tight">
                        Blueprint Successfully Forged
                    </h1>
                    <p className="text-xl text-text-secondary max-w-2xl mx-auto font-medium">
                        Your high-conviction startup blueprint is ready for immediate execution.
                    </p>
                </div>

                <div className="mt-12 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                    <Button
                        size="lg"
                        className="shadow-2xl shadow-primary/30 text-lg px-12 h-16 rounded-2xl group"
                        onClick={() => navigate(`/idea/${generatedId}`)}
                    >
                        Enter Workspace <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </div>
            </div>
        );
    }


    return (
        <div className="p-6 md:p-8 max-w-4xl mx-auto py-16">
            <div className="mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black uppercase tracking-widest mb-4">
                    Idea Generation Engine v2.4
                </div>
                <h1 className="text-5xl font-black tracking-tighter mb-4 italic">Configure Your Vision</h1>
                <p className="text-xl text-text-secondary font-medium">Provide your unique context for a hyper-tailored, validated blueprint.</p>
            </div>

            <Card className="border-white/5 bg-surface/30 glass-effect backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl">
                <form onSubmit={handleGenerate}>
                    <CardContent className="space-y-10 pt-10">
                        {/* Session 1: Skills & Interests */}
                        <div className="space-y-8">
                            <h3 className="text-xl font-black italic tracking-tight flex items-center gap-3 text-white">
                                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/20 text-primary text-sm not-italic">01</span>
                                Founder Context
                            </h3>

                            <div className="grid md:grid-cols-1 gap-8">
                                <MultiTagInput
                                    label="Core Mastery & Expertise"
                                    placeholder="e.g. distributed systems, b2b sales, photoshop..."
                                    tags={skills}
                                    onChange={setSkills}
                                />

                                <MultiTagInput
                                    label="Dynamic Interests & Domains"
                                    placeholder="e.g. biohacking, creator economy, devtools..."
                                    tags={interests}
                                    onChange={setInterests}
                                />
                            </div>
                        </div>

                        {/* Session 2: Constraints */}
                        <div className="space-y-8 pt-6 border-t border-white/5">
                            <h3 className="text-xl font-black italic tracking-tight flex items-center gap-3 text-white">
                                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 text-sm not-italic">02</span>
                                Market Constraints
                            </h3>

                            <div className="grid sm:grid-cols-2 gap-8">
                                <Select
                                    label="Target Industry"
                                    value={industry}
                                    onChange={(e) => setIndustry(e.target.value)}
                                    options={[
                                        { label: 'B2B SaaS', value: 'b2b-saas' },
                                        { label: 'Fintech', value: 'fintech' },
                                        { label: 'Healthcare', value: 'healthcare' },
                                        { label: 'E-commerce', value: 'ecommerce' },
                                        { label: 'EdTech', value: 'edtech' },
                                        { label: 'Productivity', value: 'productivity' },
                                        { label: 'Developer Tools', value: 'devtools' }
                                    ]}
                                />

                                <Select
                                    label="Architectural Timeframe"
                                    value={timeframe}
                                    onChange={(e) => setTimeframe(e.target.value)}
                                    options={[
                                        { label: 'Hyper-Fast (< 1 week)', value: 'weekend' },
                                        { label: 'Standard MVP (2-4 Weeks)', value: 'weeks' },
                                        { label: 'Full Build (2+ Months)', value: 'months' }
                                    ]}
                                />
                            </div>

                            <div className="pt-2">
                                <Slider
                                    label="Max Deployment Budget"
                                    valueLabel={`₹${budget.toLocaleString()}`}
                                    min={0}
                                    max={250000}
                                    step={5000}
                                    value={budget}
                                    onChange={(e) => setBudget(Number(e.target.value))}
                                />
                                <div className="flex justify-between text-[11px] text-text-secondary mt-2 font-bold uppercase tracking-wider">
                                    <span>₹0 (Bootstrap)</span>
                                    <span>₹2,50,000+</span>
                                </div>
                            </div>
                        </div>

                        {/* Session 3: Audience */}
                        <div className="space-y-8 pt-6 border-t border-white/5">
                            <h3 className="text-xl font-black italic tracking-tight flex items-center gap-3 text-white">
                                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 text-sm not-italic">03</span>
                                Tactical Focus
                            </h3>

                            <Input
                                label="Specific Audience (Optional)"
                                placeholder="e.g. Solo-founders in Europe, Remote HR managers..."
                                value={audience}
                                onChange={(e) => setAudience(e.target.value)}
                            />
                        </div>
                    </CardContent>

                    <CardFooter className="bg-white/[0.02] px-10 py-8 mt-10 flex flex-col sm:flex-row justify-between items-center border-t border-white/5 gap-6">
                        <p className="text-sm text-text-secondary font-medium">Uses <span className="text-white font-bold">1 Alpha Credit</span> per generation</p>
                        <Button type="submit" size="lg" className="min-w-[220px] h-14 text-base shadow-xl shadow-primary/20 rounded-xl" disabled={isGenerating}>
                            <Sparkles className="w-5 h-5 mr-3" />
                            Assemble Blueprint
                        </Button>
                    </CardFooter>
                </form>
                {error && (
                    <div className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500 animate-in shake duration-500">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <p className="font-semibold">{error}</p>
                        <Button variant="outline" size="sm" onClick={() => setIsGenerating(false)} className="ml-4 border-red-500/20 hover:bg-red-500/10 text-red-500">
                            Try Again
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    );
}
