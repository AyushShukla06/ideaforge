import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from './Button';

interface FeedCardProps {
    idea_name: string;
    tagline: string;
    opportunity_score: number;
    founder_fit_score: number;
    category: string;
    hook: string;
    trend_signal: string;
    locked_sections: string[];
}

export default function FeedCard({
    idea_name,
    tagline,
    opportunity_score,
    founder_fit_score,
    category,
    hook,
    locked_sections
}: FeedCardProps) {
    const navigate = useNavigate();

    const handleGenerateClick = () => {
        // In a real app, this would pass the context to the generator
        // For prototyping, we just navigate to the generator
        navigate('/generate');
    };

    const getScoreColor = (score: number) => {
        if (score >= 75) return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
        if (score >= 55) return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
        return 'text-red-400 bg-red-400/10 border-red-400/20';
    };

    return (
        <div className="group relative w-full max-w-sm rounded-[16px] bg-[rgba(12,26,26,0.8)] border border-[rgba(16,185,129,0.12)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-[0_8px_32px_-8px_rgba(16,185,129,0.2)] flex flex-col items-start text-left overflow-hidden">

            {/* Top Row: Category & Score */}
            <div className="flex w-full items-center justify-between mb-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
                    {category}
                </span>
                <div className={cn("inline-flex items-center gap-1.5 px-3 py-1 rounded-full border", getScoreColor(opportunity_score))}>
                    <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">Score</span>
                    <span className="text-sm font-black italic tracking-tighter">{opportunity_score}</span>
                </div>
            </div>

            {/* Title & Tagline */}
            <h3 className="text-xl font-bold text-primary mt-3 leading-tight tracking-tight">
                {idea_name}
            </h3>
            <p className="text-[14px] italic text-text-secondary mt-1">
                "{tagline}"
            </p>

            {/* Personalized Hook */}
            <div className="mt-4 w-full bg-[rgba(16,185,129,0.06)] border-l-[3px] border-emerald-500 p-3 rounded-r-lg">
                <p className="text-[13px] text-text-secondary font-medium leading-relaxed">
                    {hook}
                </p>
            </div>

            {/* Locked Preview Strip */}
            <div className="w-full mt-4 relative pt-2 pb-4">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(12,26,26,0.8)] to-[rgba(12,26,26,1)] z-10 flex items-end justify-center pb-2 pointer-events-none">
                    <span className="text-xs font-bold text-white uppercase tracking-widest pointer-events-auto">
                        Generate full blueprint to unlock →
                    </span>
                </div>

                <div className="space-y-2 opacity-40 blur-[4px] pointer-events-none select-none">
                    {locked_sections.map((section, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                            <Lock className="w-3 h-3 text-text-secondary" />
                            <span className="text-xs text-text-secondary font-medium">{section}</span>
                        </div>
                    ))}
                </div>
            </div>

            <Button
                onClick={handleGenerateClick}
                className="w-full mt-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl uppercase text-[10px] tracking-widest font-black transition-colors"
            >
                Start Build
            </Button>

            {/* Founder Fit Bar */}
            <div className="w-full mt-5 pt-4 border-t border-white/5">
                <div className="flex justify-between items-end mb-1.5">
                    <span className="text-[11px] uppercase text-text-muted font-bold tracking-widest">Your Founder Fit</span>
                    <span className="text-xs font-black text-emerald-400">{founder_fit_score}%</span>
                </div>
                <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-emerald-500 w-0 transition-all duration-1000 ease-out"
                        style={{ width: `${founder_fit_score}%` }}
                    />
                </div>
            </div>

        </div>
    );
}
