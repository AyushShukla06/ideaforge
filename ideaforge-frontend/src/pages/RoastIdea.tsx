import { useState } from 'react';
import { ShieldAlert, Flame, ArrowRight, Zap } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export default function RoastIdea() {
    const [idea, setIdea] = useState('');
    const [isRoasting, setIsRoasting] = useState(false);
    const [roastData, setRoastData] = useState<any>(null);

    const handleRoast = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!idea.trim() || isRoasting) return;

        setIsRoasting(true);
        setRoastData(null);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/roast`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ideaSentence: idea })
            });
            const data = await response.json();
            if (data.success) {
                setRoastData(data.roast);
            } else {
                alert(data.error || "Failed to roast.");
            }
        } catch (error) {
            alert("Network error.");
        } finally {
            setIsRoasting(false);
        }
    };

    return (
        <div className="min-h-screen bg-background relative selection:bg-red-500/30">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.05),transparent_50%)]"></div>

            <div className="max-w-4xl mx-auto px-6 pt-32 pb-20 relative z-10 flex flex-col items-center">
                {/* Header */}
                <div className="text-center space-y-6 mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 font-black uppercase tracking-widest text-[10px]">
                        <Flame className="w-4 h-4" /> Brutal Reality Check
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter text-white leading-none">
                        ROAST MY <span className="text-red-500">IDEA.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-text-secondary font-medium italic max-w-2xl mx-auto">
                        Give us one sentence. We will give you three sentences of structural flaws, real competitors, and a defensible pivot.
                    </p>
                </div>

                {/* Input Form */}
                <form onSubmit={handleRoast} className="w-full max-w-3xl relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-red-500/50 to-orange-500/50 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                    <div className="relative flex flex-col md:flex-row items-center bg-surface border border-white/10 p-2 rounded-2xl gap-2 focus-within:border-red-500/50 transition-colors">
                        <Input
                            type="text"
                            placeholder="e.g. Note-taking app for freelance designers..."
                            maxLength={280}
                            className="border-0 bg-transparent text-xl md:text-2xl py-6 px-6 focus-visible:ring-0 placeholder:text-white/20 italic font-medium w-full"
                            value={idea}
                            onChange={(e) => setIdea(e.target.value)}
                            disabled={isRoasting}
                        />
                        <Button
                            type="submit"
                            disabled={isRoasting || !idea.trim()}
                            className="w-full md:w-auto h-16 px-12 rounded-xl bg-red-500 hover:bg-red-600 border border-red-400 text-white font-black uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center whitespace-nowrap"
                        >
                            {isRoasting ? 'Igniting...' : 'Roast Me'} <ArrowRight className="w-5 h-5 ml-3" />
                        </Button>
                    </div>
                    <p className="text-right text-xs text-text-secondary mt-3 font-bold uppercase tracking-widest">Max 280 Characters</p>
                </form>

                {/* Results */}
                {roastData && (
                    <div className="w-full max-w-3xl mt-20 animate-in fade-in slide-in-from-bottom-10 flex flex-col gap-8">
                        <div className="flex justify-between items-end border-b border-white/10 pb-6">
                            <h3 className="text-3xl font-black italic tracking-tighter text-white">THE VERDICT.</h3>
                            <div className="text-right flex flex-col items-end">
                                <span className="text-[10px] uppercase font-black tracking-widest text-text-secondary">Opportunity Score</span>
                                <span className={`text-5xl font-black italic tracking-tighter ${roastData.score < 45 ? 'text-red-500' : roastData.score < 70 ? 'text-orange-500' : 'text-emerald-500'}`}>
                                    {roastData.score}<span className="text-2xl opacity-50">/100</span>
                                </span>
                                <span className={`text-xs mt-1 font-black tracking-widest uppercase px-2 py-1 rounded bg-white/5 border border-white/10 ${roastData.score < 45 ? 'text-red-500' : roastData.score < 70 ? 'text-orange-500' : 'text-emerald-500'}`}>{roastData.verdict}</span>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div className="bg-red-500/10 border border-red-500/20 p-8 rounded-3xl relative overflow-hidden">
                                <ShieldAlert className="absolute -top-10 -right-10 w-48 h-48 text-red-500/10" />
                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500 mb-4 inline-flex items-center gap-2"><Flame className="w-4 h-4" /> The Roast</h4>
                                <p className="text-2xl text-red-100 font-bold italic leading-relaxed">
                                    "{roastData.roast}"
                                </p>
                            </div>

                            <div className="bg-emerald-500/10 border border-emerald-500/20 p-8 rounded-3xl relative overflow-hidden">
                                <Zap className="absolute -top-10 -right-10 w-48 h-48 text-emerald-500/10" />
                                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500 mb-4 inline-flex items-center gap-2"><Zap className="w-4 h-4" /> The Pivot</h4>
                                <p className="text-xl text-emerald-100 font-bold italic leading-relaxed">
                                    "{roastData.pivot}"
                                </p>
                            </div>
                        </div>

                        <div className="mt-8 text-center pt-8 border-t border-white/5">
                            <p className="text-text-secondary text-sm italic font-medium">Want the full 20-page strategic architecture?</p>
                            <a href="/generate" className="inline-block mt-4 px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-black uppercase tracking-widest text-[10px] transition-colors">
                                Build Full Blueprint
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
