import { Link } from 'react-router-dom';
import { IdeaCard } from '../components/ui/IdeaCard';
import FeedCard from '../components/ui/FeedCard';
import { Button } from '../components/ui/Button';
import { Sparkles, Star, Zap, ShieldCheck, CreditCard, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Dashboard() {
    const [recentIdeas, setRecentIdeas] = useState<any[]>([]);
    const [feedCards, setFeedCards] = useState<any[]>([]);
    const [isFeedLoading, setIsFeedLoading] = useState(true);

    useEffect(() => {
        const fetchFeed = async () => {
            try {
                // Mock user profile data for the prompt
                const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/feed`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        skills: ["React", "TypeScript", "UI/UX Design"],
                        interests: ["Creator Economy", "B2B SaaS"],
                        budget_range: "Bootstrapped (<$10k)",
                        market_preference: "B2B",
                        previously_generated_ideas: ["SyncWorkspace", "FlowState AI"]
                    })
                });
                const data = await response.json();
                if (data.success && data.feed?.cards) {
                    setFeedCards(data.feed.cards);
                }
            } catch (error) {
                console.error("Failed to fetch weekly feed:", error);
            } finally {
                setIsFeedLoading(false);
            }
        };

        fetchFeed();
        // Load dynamically generated ideas from sessionStorage
        const keys = Object.keys(sessionStorage).filter(k => k.startsWith('blueprint-'));
        const dynamicIdeas = keys.map(k => {
            const data = JSON.parse(sessionStorage.getItem(k) || '{}');
            return {
                id: k.replace('blueprint-', ''),
                title: data.idea_name,
                tagline: data.tagline,
                industry: data.industry_tag,
                date: "Forged recently",
                isStarred: false
            };
        });

        const dummyIdeas = [
            {
                id: "1",
                title: "SyncWorkspace",
                tagline: "Unified workspace aggregator with deep tool integrations for mid-market product teams.",
                industry: "B2B SaaS",
                date: "2 hours ago",
                isStarred: true
            },
            {
                id: "2",
                title: "FlowState AI",
                tagline: "Context-aware AI assistant that automates meeting notes and task delegation without recording audio.",
                industry: "Productivity",
                date: "1 day ago",
                isStarred: false
            }
        ];

        setRecentIdeas([...dynamicIdeas, ...dummyIdeas]);
    }, []);

    return (
        <div className="p-6 md:p-12 max-w-7xl mx-auto space-y-16 pb-32">
            {/* Header Area */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 border-b border-white/5 pb-12">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
                        Foundry Status: Operational
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black tracking-tighter italic text-white leading-[0.9]">
                        COMMAND CENTER.
                    </h1>
                    <p className="text-xl text-text-secondary font-medium italic">
                        Assemble your next high-conviction venture from the blueprints below.
                    </p>
                </div>
                <Link to="/generate">
                    <Button size="lg" className="h-16 px-10 text-lg shadow-2xl shadow-primary/30 rounded-2xl group italic font-black">
                        <Sparkles className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                        Assemble New Blueprint
                    </Button>
                </Link>
            </div>

            {/* Stats Grid - Premium Glass Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Forged', val: '14', icon: Zap, color: 'text-primary' },
                    { label: 'Avg Validation', val: '88%', icon: ShieldCheck, color: 'text-emerald-400' },
                    { label: 'Active Vaults', val: '5', icon: Star, color: 'text-amber-400' },
                    { label: 'Alpha Credits', val: '42', icon: CreditCard, color: 'text-blue-400' }
                ].map((stat, i) => (
                    <div key={i} className="bg-white/[0.02] border border-white/5 glass-effect rounded-2xl p-6 hover:border-white/10 transition-all duration-300 group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`w-10 h-10 rounded-xl bg-surface border border-white/5 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-black italic text-text-secondary/50 uppercase tracking-widest leading-none">Real-time</span>
                        </div>
                        <p className="text-[11px] text-text-secondary font-black uppercase tracking-widest mb-1">{stat.label}</p>
                        <p className="text-3xl font-black italic text-white tracking-tighter">{stat.val}</p>
                    </div>
                ))}
            </div>

            {/* Weekly Opportunity Feed Section */}
            <div className="space-y-8 pt-10 border-t border-white/5">
                <div className="flex flex-col gap-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 w-fit rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em]">
                        <Zap className="w-3 h-3" /> Weekly Match
                    </div>
                    <h2 className="text-3xl font-black italic tracking-tighter text-white">YOUR OPPORTUNITY FEED.</h2>
                    <p className="text-text-secondary font-medium italic text-sm">3 tailored theses based on your React + UI/UX skills.</p>
                </div>

                {isFeedLoading ? (
                    <div className="flex items-center justify-center p-20 border border-white/5 border-dashed rounded-3xl">
                        <div className="animate-pulse flex items-center gap-3 text-emerald-500 font-bold italic tracking-widest text-sm uppercase">
                            <Sparkles className="w-5 h-5 animate-spin" /> Synthesizing Matches...
                        </div>
                    </div>
                ) : feedCards.length > 0 ? (
                    <div className="flex overflow-x-auto pb-8 -mx-6 px-6 md:mx-0 md:px-0 gap-6 snap-x snap-mandatory hide-scrollbar">
                        {feedCards.map((card, idx) => (
                            <div key={idx} className="snap-center shrink-0">
                                <FeedCard {...card} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="p-10 border border-white/5 bg-white/[0.02] rounded-3xl text-center">
                        <p className="text-text-secondary italic">No high-confidence matches found this week. Update your profile skills to unlock new vectors.</p>
                    </div>
                )}
            </div>

            {/* Recent Ideas Section */}
            <div className="space-y-10">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-8 bg-primary rounded-full"></div>
                        <h2 className="text-3xl font-black italic tracking-tighter text-white">LATEST ARCHITECTURES</h2>
                    </div>
                    <Link to="/history" className="group flex items-center gap-2 text-xs font-black uppercase tracking-widest text-text-secondary hover:text-primary transition-colors">
                        Enter Vault <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {recentIdeas.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-24 text-center">
                    {/* Animated icon */}
                    <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 animate-pulse">
                      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                        <path d="M20 5 L35 12 L35 28 L20 35 L5 28 L5 12 Z" stroke="#10B981" strokeWidth="1.5" fill="none"/>
                        <circle cx="20" cy="20" r="5" fill="#10B981" opacity="0.6"/>
                        <path d="M20 14 L20 10 M20 30 L20 26 M14 20 L10 20 M30 20 L26 20" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>

                    <h2 className="text-2xl font-bold text-slate-100 mb-3">
                      Your startup journey starts here
                    </h2>
                    <p className="text-slate-400 text-base max-w-md mb-8">
                      Generate your first AI-powered startup blueprint in 60 seconds. 
                      Personalized to your skills, budget, and market.
                    </p>

                    <a 
                      href="/generate"
                      className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:scale-105 shadow-lg shadow-emerald-500/20"
                    >
                      <span>✦</span>
                      <span>Forge My First Idea</span>
                      <span>→</span>
                    </a>

                    <p className="text-slate-600 text-xs mt-4 font-mono">
                      No credit card required · Ready in 60 seconds
                    </p>

                    {/* Preview cards hint */}
                    <div className="flex gap-4 mt-12 opacity-40 scale-95 pointer-events-none">
                      {[87, 74, 91].map(score => (
                        <div key={score} className="w-48 bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                          <div className="h-3 bg-slate-700 rounded mb-3 w-3/4" />
                          <div className="h-2 bg-slate-700 rounded mb-2" />
                          <div className="h-2 bg-slate-700 rounded mb-4 w-2/3" />
                          <div className="inline-flex items-center gap-1 bg-emerald-500/20 rounded-full px-2 py-1">
                            <span className="text-emerald-400 text-xs font-mono font-bold">{score}/100</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {recentIdeas.map(idea => (
                        <Link key={idea.id} to={`/idea/${idea.id}`} className="block h-full group">
                            <IdeaCard
                                title={idea.title}
                                tagline={idea.tagline}
                                industry={idea.industry}
                                date={idea.date}
                                isStarred={idea.isStarred}
                                className="h-full"
                            />
                        </Link>
                    ))}

                    {/* Empty/CTA Card */}
                    <Link to="/generate" className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-white/5 rounded-3xl group hover:border-primary/30 transition-all duration-500 hover:bg-primary/5 min-h-[280px]">
                        <div className="w-16 h-16 rounded-3xl bg-white/[0.03] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                            <Sparkles className="w-8 h-8 text-text-secondary group-hover:text-primary" />
                        </div>
                        <p className="text-lg font-black italic text-text-secondary group-hover:text-white transition-colors">Forge Another Blueprint</p>
                    </Link>
                </div>
                )}
            </div>
        </div>
    );
}
