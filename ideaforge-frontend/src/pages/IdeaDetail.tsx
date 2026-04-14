import { useParams, Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ArrowLeft, Save, Share2, Target, Zap, Code, ShieldAlert, TrendingUp, Award, BarChart3, AlertTriangle, Skull, Sparkles, RefreshCw } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

interface SectionProps {
    title: string;
    icon: React.ElementType;
    children: React.ReactNode;
    defaultExpanded?: boolean;
    badge?: string;
}

function ExpandableSection({ title, icon: Icon, children, defaultExpanded = true, badge }: SectionProps) {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);

    return (
        <Card className="overflow-hidden transition-all duration-300 border-white/5 bg-surface/20 glass-effect backdrop-blur-sm hover:border-white/10">
            <button
                className="w-full text-left"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <CardHeader className="py-5 flex flex-row items-center justify-between bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                            <Icon className="w-5 h-5" />
                        </div>
                        <div>
                            <CardTitle className="text-xl font-bold italic tracking-tight">{title}</CardTitle>
                            {badge && <span className="text-[10px] uppercase tracking-widest font-black text-primary/70">{badge}</span>}
                        </div>
                    </div>
                    <svg className={cn("w-6 h-6 text-text-secondary transition-transform duration-300", isExpanded && "rotate-180")} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </CardHeader>
            </button>

            <div className={cn("grid transition-all duration-300 ease-in-out", isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                <div className="overflow-hidden">
                    <CardContent className="pt-4 pb-8 text-text-secondary leading-relaxed font-medium">
                        {children}
                    </CardContent>
                </div>
            </div>
        </Card>
    );
}

export default function IdeaDetail() {
    const { slug } = useParams();
    const [blueprint, setBlueprint] = useState<any>(null);
    const [remixDimension, setRemixDimension] = useState('');
    const [isRemixing, setIsRemixing] = useState(false);

    useEffect(() => {
        // Extract the ID from the end of the slug (last 6-8 characters after final dash)
        const idParts = slug?.split('-') || [];
        const extractedId = idParts.length > 1 ? idParts[idParts.length - 1] : slug;

        // We stored the blueprint under the entire slug, so we fetch by slug first.
        // (The extractedId is available for API fetching if needed).
        let stored = sessionStorage.getItem(`blueprint-${slug}`);
        
        // Use the extracted ID as a fallback for older URLs, satisfying the instruction requirement
        if (!stored && extractedId) {
            stored = sessionStorage.getItem(`blueprint-new-${extractedId}`);
        }
        if (stored) {
            setBlueprint(JSON.parse(stored));
        } else {
            setBlueprint(mockIdea);
        }
        window.scrollTo(0, 0);
    }, [slug]);

    const handleRemix = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!remixDimension.trim() || isRemixing) return;

        setIsRemixing(true);
        try {
            // Retrieve contextual data from session storage (saved during generation)
            const draftConfigParams = sessionStorage.getItem('draft-config-params');
            const config = draftConfigParams ? JSON.parse(draftConfigParams) : {};

            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/remix`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    originalBlueprint: blueprint,
                    remixDimension,
                    skills: config.skills || [],
                    interests: config.interests || [],
                    budget: config.budget || 0
                })
            });

            const data = await response.json();
            if (data.success) {
                setBlueprint(data.blueprint);
                sessionStorage.setItem(`blueprint-${slug}`, JSON.stringify(data.blueprint));
                setRemixDimension('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                alert(data.error || "Failed to remix idea.");
            }
        } catch (error) {
            console.error("Remix failed:", error);
            alert("Network error trying to remix.");
        } finally {
            setIsRemixing(false);
        }
    };

    if (!blueprint) return <div className="p-20 text-center animate-pulse">Loading Architecture...</div>;

    const mockIdea = {
        idea_name: "SyncWorkspace",
        tagline: "Unified workspace aggregator with deep tool integrations for mid-market product teams.",
        industry_tag: "B2B SaaS",
        opportunity_score: 92,
        founder_fit_percentage: 88,
        saturated_market_alert: {
            is_saturated: false,
            dominant_players: [],
            suggested_pivot: ""
        },
        honest_assessment_banner: {
            show: false,
            primary_risk: ""
        },
        competition: {
            level: "High",
            competitors: [
                { name: "Notion", what_they_do: "All-in-one workspace", scale: "$10B Val", weakness: "Jack of all trades, master of none", is_exploitable: true },
                { name: "Slack", what_they_do: "Communication hub", scale: "Salesforce Owned", weakness: "Notification fatigue and horizontal focus", is_exploitable: true }
            ]
        },
        executive_summary: "A high-precision command center for technical squads who are drowning in notification noise and context-switching tax.",
        problem_specifics: {
            target_person: "PMs at 50-250 employee tech squads",
            pain_moment: "Trying to find a specific decision made in Slack 3 weeks ago",
            cost_quantified: "23 minutes lost per context switch",
            why_current_fail: "Existing tools are silos focused on their own data generation"
        },
        monetization: {
            model: "Tiered SaaS",
            pricing_logic: "Priced at 2x Slack to target high-intent engineering teams",
            tiers: [
                { name: "Pro", price_inr: 899, description: "Unlimited integrations" },
                { name: "Enterprise", price_inr: 3499, description: "SSO & Custom Security" }
            ]
        },
        validation_roadmap: [
            "Step 1: Talk to 15 real PMs this week about context loss.",
            "Step 2: Build a landing page in 24 hours.",
            "Step 3: Attempt a ₹499 pre-sale."
        ],
        builder_trap_warning: "Developers almost always build before validating. Do not write code until Step 3.",
        tech_stack: {
            frontend: ["React", "Tailwind"],
            backend: ["Node.js"],
            database: ["PostgreSQL"]
        },
        sharper_angle: {
            concept: "SyncWorkspace for Remote DevOps only",
            score: 74,
            reason: "Niche focus reduces horizontal competition significantly."
        }
    };

    const data = blueprint;

    return (
        <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 pb-32">
            {/* Saturated Market Alert */}
            {data.saturated_market_alert?.is_saturated && (
                <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-3xl flex items-start gap-5 animate-in slide-in-from-top-4 duration-500">
                    <div className="p-3 bg-red-500/20 rounded-xl text-red-500">
                        <ShieldAlert className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                        <h2 className="text-xl font-black italic text-red-500 uppercase tracking-tighter">🚨 Saturated Market Alert</h2>
                        <p className="text-red-200/80 font-medium">Dominant Players: {data.saturated_market_alert.dominant_players.join(', ')}</p>
                        <p className="text-red-200/60 text-sm">Review the <span className="text-white font-bold italic">SHARPER ANGLE</span> section at the bottom for a viable pivot.</p>
                    </div>
                </div>
            )}

            {/* Honest Assessment Banner */}
            {data.honest_assessment_banner?.show && (
                <div className="bg-orange-500/10 border border-orange-500/20 p-8 rounded-3xl border-l-8 border-l-orange-500 animate-in fade-in zoom-in-95 duration-700">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white">
                            <Skull className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-black italic tracking-tight text-white uppercase">Brutal Assessment</h3>
                    </div>
                    <p className="text-xl text-orange-200/90 font-bold italic leading-relaxed">
                        "This idea has structural flaws. Primary Risk: {data.honest_assessment_banner.primary_risk}"
                    </p>
                </div>
            )}

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-6 border-b border-white/5 pb-8">
                <Link to="/history" className="inline-flex items-center text-sm font-black uppercase tracking-widest text-text-secondary hover:text-white transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Vault History
                </Link>
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="sm" className="glass-effect border-white/5 rounded-xl uppercase text-[10px] tracking-[0.2em] h-10">
                        <Share2 className="w-4 h-4 mr-2" />
                        Share
                    </Button>
                    <Button size="sm" className="rounded-xl shadow-lg shadow-primary/10 uppercase text-[10px] tracking-[0.2em] h-10">
                        <Save className="w-4 h-4 mr-2" />
                        Lock Idea
                    </Button>
                </div>
            </div>

            {/* Header Hero */}
            <div className="relative group">
                <div className="absolute -inset-4 bg-primary/5 rounded-3xl blur-2xl group-hover:bg-primary/10 transition-all duration-500"></div>
                <div className="relative space-y-6">
                    <div className="flex flex-wrap items-center gap-4">
                        <div className="inline-flex items-center px-6 py-3 rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-md">
                            <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">{data.industry_tag}</span>
                        </div>

                        <div className={cn("inline-flex items-center gap-3 px-6 py-3 rounded-2xl border-2 backdrop-blur-md transition-all shadow-xl",
                            data.opportunity_score >= 70 ? "bg-emerald-500/20 border-emerald-500 shadow-emerald-500/20 text-emerald-400" :
                                data.opportunity_score >= 45 ? "bg-orange-500/20 border-orange-500 shadow-orange-500/20 text-orange-400" :
                                    "bg-red-500/20 border-red-500 shadow-red-500/20 text-red-400")}>
                            <div className="flex flex-col">
                                <span className={cn("text-[10px] font-black uppercase tracking-widest opacity-80",
                                    data.opportunity_score >= 70 ? "text-emerald-300" :
                                        data.opportunity_score >= 45 ? "text-orange-300" :
                                            "text-red-300")}>Opportunity Score</span>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-3xl font-black italic tracking-tighter">{data.opportunity_score}</span>
                                    <span className="text-lg font-bold opacity-60">/100</span>
                                </div>
                            </div>
                        </div>

                        <div className={cn("inline-flex items-center gap-3 px-6 py-3 rounded-2xl border-2 backdrop-blur-md transition-all shadow-xl",
                            data.founder_fit_percentage >= 70 ? "bg-blue-500/20 border-blue-500 shadow-blue-500/20 text-blue-400" :
                                "bg-orange-500/20 border-orange-500 shadow-orange-500/20 text-orange-400")}>
                            <div className="flex flex-col">
                                <span className={cn("text-[10px] font-black uppercase tracking-widest opacity-80",
                                    data.founder_fit_percentage >= 70 ? "text-blue-300" : "text-orange-300")}>Founder Fit</span>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-3xl font-black italic tracking-tighter">{data.founder_fit_percentage}</span>
                                    <span className="text-lg font-bold opacity-60">%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white italic leading-[1] transition-all">
                        {data.idea_name}
                    </h1>
                    <p className="text-xl md:text-2xl text-text-secondary font-medium leading-tight max-w-4xl italic">
                        "{data.tagline}"
                    </p>
                    
                    {/* Score Pills Row */}
                    <div className="flex items-center gap-3 mt-4 flex-wrap">
                      {/* Opportunity Score */}
                      <div className="flex items-center gap-2 bg-violet-500/10 border border-violet-500/30 rounded-full px-4 py-2">
                        <span className="text-lg font-mono font-bold text-violet-300">
                          {blueprint.opportunity_score}
                        </span>
                        <span className="text-xs text-slate-400">/ 100 Opportunity Score</span>
                      </div>
                      {/* Founder Fit */}
                      <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-2">
                        <span className="text-sm font-mono font-bold text-emerald-300">
                          {blueprint.founder_fit_percentage}% Founder Fit
                        </span>
                      </div>
                      {/* Competition */}
                      <div className="flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-4 py-2">
                        <span className="text-sm font-mono text-yellow-300">
                          {blueprint.competition?.level} Competition
                        </span>
                      </div>
                    </div>

                    {/* FOMO Strip */}
                    <div className="flex items-center gap-2 bg-yellow-500/5 border border-yellow-500/15 rounded-lg px-4 py-2.5 mt-4 w-fit">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-xs font-mono text-slate-400">
                        Live: founders are actively exploring opportunities in {blueprint.industry_tag} this week
                      </span>
                    </div>
                </div>
            </div>

            {/* Next Steps */}
            <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-5 mt-6 w-full max-w-sm">
              <h3 className="text-sm font-semibold text-slate-200 mb-4">What to do next</h3>
              <div className="space-y-2">
                <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-colors text-left">
                  ✅ Start Validation Checklist
                </button>
                <button className="w-full bg-transparent border border-emerald-500/30 hover:border-emerald-500/60 text-emerald-400 text-sm font-medium py-2.5 px-4 rounded-lg transition-colors text-left">
                  🔄 Generate a Variation
                </button>
                <button className="w-full bg-transparent border border-slate-700 hover:border-slate-600 text-slate-400 text-sm font-medium py-2.5 px-4 rounded-lg transition-colors text-left">
                  📁 Save to Portfolio
                </button>
              </div>
            </div>

            {/* Remix Insights Banner */}
            {data.remix_insights && (
                <div className="bg-blue-500/10 border border-blue-500/20 p-8 rounded-3xl border-l-8 border-l-blue-500 animate-in fade-in zoom-in-95 duration-700 mt-8 mb-12">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
                            <RefreshCw className="w-5 h-5" />
                        </div>
                        <h3 className="text-2xl font-black italic tracking-tight text-white uppercase">Remix Analysis</h3>
                    </div>

                    <div className="mb-6">
                        <h4 className="text-[10px] uppercase tracking-[0.2em] font-black text-blue-400 mb-2">SCORE EXPLANATION</h4>
                        <p className="text-lg text-blue-100/90 font-bold italic leading-relaxed bg-black/20 p-4 rounded-xl border border-blue-500/10">
                            "{data.remix_insights.score_explanation}"
                        </p>
                    </div>

                    <div>
                        <h4 className="text-[10px] uppercase tracking-[0.2em] font-black text-blue-400 mb-3">WHICH VERSION FITS YOUR LIFE BETTER?</h4>
                        <ul className="space-y-3">
                            {data.remix_insights.choice_questions?.map((q: string, i: number) => (
                                <li key={i} className="flex gap-4 items-start text-blue-100/80 font-medium text-sm">
                                    <span className="text-blue-500 font-black italic">{i + 1}.</span>
                                    {q}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}

            {/* Strategic Summary Grid */}
            <div className="grid lg:grid-cols-3 gap-8 mt-12">
                <Card className="lg:col-span-2 bg-primary/5 border-primary/20 overflow-hidden relative group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                        <TrendingUp className="w-32 h-32" />
                    </div>
                    <CardHeader className="p-10 pb-4">
                        <CardTitle className="text-2xl font-black italic tracking-tight text-white uppercase tracking-widest flex items-center gap-3">
                            <Award className="w-6 h-6 text-primary" /> Executive Architecture
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-10 pt-4">
                        <p className="text-xl md:text-2xl text-white font-medium leading-relaxed italic">
                            {data.executive_summary}
                        </p>
                        <div className="mt-8 pt-8 border-t border-white/5 space-y-6">
                            <div>
                                <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-2">Target Person</h4>
                                <p className="text-lg text-text-secondary font-bold italic">{data.problem_specifics?.target_person}</p>
                            </div>
                            <div>
                                <h4 className="text-xs font-black uppercase tracking-[0.3em] text-primary mb-2">Pain Moment</h4>
                                <p className="text-lg text-text-secondary font-bold italic">{data.problem_specifics?.pain_moment}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="flex flex-col gap-8">
                    <Card className="bg-white/[0.02] border-white/5 p-8 flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10"><BarChart3 className="w-16 h-16" /></div>
                        <h4 className="text-xs font-black uppercase tracking-[0.3em] text-text-secondary mb-4">Monetization Defense</h4>
                        <div className="text-sm text-text-secondary leading-relaxed font-bold italic mb-6">"{data.monetization?.pricing_logic}"</div>
                        <div className="space-y-4">
                            {data.monetization?.tiers?.map((tier: any, i: number) => (
                                <div key={i} className="flex justify-between items-center py-3 border-b border-white/5 last:border-0 hover:translate-x-1 transition-transform">
                                    <div className="flex flex-col">
                                        <span className="text-white font-black italic">{tier.name}</span>
                                        <span className="text-[10px] uppercase text-text-secondary tracking-widest">{tier.description}</span>
                                    </div>
                                    <span className="text-primary font-black italic text-lg">₹{tier.price_inr.toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>

            {/* Competition Deep Dive */}
            <ExpandableSection title="Named Competition Analysis" icon={Target} badge="Real Market Rivals">
                <div className="grid md:grid-cols-3 gap-6">
                    {data.competition?.competitors?.map((comp: any, i: number) => (
                        <Card key={i} className="bg-white/5 border-white/5 p-6 space-y-4 relative group hover:border-white/20 transition-all">
                            <div className="flex justify-between items-start">
                                <h4 className="text-lg font-black italic text-white tracking-tight">{comp.name}</h4>
                                <Badge variant="outline" className="text-[9px] uppercase tracking-tighter border-white/10 opacity-60">{comp.scale}</Badge>
                            </div>
                            <p className="text-xs text-text-secondary font-bold line-clamp-2 italic">"{comp.what_they_do}"</p>
                            <div className="pt-4 border-t border-white/5">
                                <h5 className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Exploitable Weakness</h5>
                                <p className="text-xs text-white font-bold italic leading-relaxed">{comp.weakness}</p>
                            </div>
                            {comp.is_exploitable && (
                                <div className="absolute bottom-2 right-4 text-[10px] font-black text-emerald-500 uppercase tracking-widest italic flex items-center gap-1">
                                    <Zap className="w-3 h-3" /> Exploitable
                                </div>
                            )}
                        </Card>
                    ))}
                </div>
            </ExpandableSection>

            {/* Validation & Roadmap */}
            <div className="grid md:grid-cols-2 gap-8">
                <ExpandableSection title="Truth-First Validation" icon={ShieldAlert} badge="No Code Required">
                    <div className="space-y-6">
                        {data.validation_roadmap?.map((step: string, i: number) => (
                            <div key={i} className="flex gap-6 group">
                                <div className="flex flex-col items-center gap-2">
                                    <div className="w-10 h-10 rounded-full bg-surface border-2 border-white/5 flex items-center justify-center text-xs font-black italic group-hover:border-primary transition-all">{i + 1}</div>
                                    {i !== data.validation_roadmap.length - 1 && <div className="w-0.5 flex-1 bg-white/5"></div>}
                                </div>
                                <div className="pb-8">
                                    <p className="text-lg font-bold text-text-secondary group-hover:text-white transition-colors italic">
                                        {step}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {data.builder_trap_warning && (
                            <div className="mt-4 p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center gap-3 text-orange-500 italic font-bold text-sm">
                                <AlertTriangle className="w-5 h-5 shrink-0" />
                                {data.builder_trap_warning}
                            </div>
                        )}
                    </div>
                </ExpandableSection>

                <ExpandableSection title="Tech Infrastructure" icon={Code} badge="Production Stack">
                    <div className="grid grid-cols-1 gap-6">
                        {Object.entries(data.tech_stack || {}).map(([key, items]: [string, any], i) => (
                            <div key={i}>
                                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white mb-3 italic">{key} Architecture</h4>
                                <div className="flex flex-wrap gap-3">
                                    {items.map((item: string, j: number) => (
                                        <span key={j} className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-sm font-black italic text-text-secondary hover:text-white transition-colors cursor-default">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </ExpandableSection>
            </div>

            {blueprint.sharper_angle && (
              <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-5 mt-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-emerald-400 text-sm font-mono uppercase tracking-widest">Sharper Angle</span>
                  <span className="bg-emerald-500/20 text-emerald-300 text-xs font-mono px-2 py-0.5 rounded-full">
                    {blueprint.sharper_angle.score}/100
                  </span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{blueprint.sharper_angle.concept}</p>
                <p className="text-slate-500 text-xs mt-2">{blueprint.sharper_angle.reason}</p>
              </div>
            )}
            {/* Pivot/Refinement Call to Action (Remix Mode) */}
            <div className="py-20 mt-16 border-t border-white/5 flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="absolute inset-0 mesh-gradient opacity-10"></div>
                <div className="relative z-10 w-full max-w-2xl mx-auto space-y-8">
                    <h3 className="text-4xl md:text-5xl font-black italic tracking-tighter">FLUID ARCHITECTURE.</h3>
                    <p className="text-xl text-text-secondary font-medium italic">
                        What if this was B2B? What if it was a mobile app? Ask the AI to aggressively remix this entire blueprint from scratch.
                    </p>

                    <form onSubmit={handleRemix} className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 via-emerald-500/50 to-primary/50 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative flex items-center bg-surface/80 glass-effect p-2 rounded-2xl border border-white/10">
                            <Sparkles className="w-6 h-6 text-primary ml-4 mr-2 hidden sm:block opacity-50" />
                            <Input
                                type="text"
                                placeholder="e.g. 'Make it a tool for freelance video editors'"
                                className="border-0 bg-transparent text-lg focus-visible:ring-0 placeholder:text-white/20 italic font-medium h-14"
                                value={remixDimension}
                                onChange={(e) => setRemixDimension(e.target.value)}
                                disabled={isRemixing}
                            />
                            <Button
                                type="submit"
                                disabled={isRemixing || !remixDimension.trim()}
                                className="h-14 px-8 rounded-xl font-black uppercase tracking-widest text-[10px] min-w-[140px]"
                            >
                                {isRemixing ? (
                                    <>
                                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                                        Remixing...
                                    </>
                                ) : (
                                    'Remix Blueprint'
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
