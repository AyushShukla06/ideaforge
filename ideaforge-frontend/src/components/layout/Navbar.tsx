
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, BrainCircuit } from 'lucide-react';
import { UserButton } from '@clerk/clerk-react';

export default function Navbar() {
    const location = useLocation();
    const isAuthPage = location.pathname === '/auth';
    const usedIdeas = 14;
    const totalIdeas = 20;

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
            <div className="container-custom flex h-16 items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-primary/10 p-1.5 rounded-lg group-hover:bg-primary/20 transition-colors">
                            <BrainCircuit className="h-6 w-6 text-primary" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white italic">IdeaForge<span className="text-primary">.ai</span></span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-6">
                        <Link to="/how-it-works" className="text-sm font-medium text-text-secondary hover:text-white transition-colors">How it works</Link>
                        <Link to="/pricing" className="text-sm font-medium text-text-secondary hover:text-white transition-colors">Pricing</Link>
                        <Link to="/roast" className="text-sm font-black uppercase tracking-widest text-red-500 hover:text-red-400 transition-colors ml-4 flex items-center gap-1"><span className="text-base">🔥</span> Roast</Link>
                        <Link to="/how-it-works" className="text-sm font-medium text-text-secondary hover:text-white transition-colors">How it works</Link>
                        <Link to="/pricing" className="text-sm font-medium text-text-secondary hover:text-white transition-colors">Pricing</Link>
                    </nav>
                </div>

                <div className="flex gap-4 items-center">
                    {!isAuthPage && location.pathname === '/' ? (
                        <>
                            <Link to="/auth" className="text-sm font-medium text-text-secondary hover:text-white transition-colors">
                                Sign In
                            </Link>
                            <Link to="/auth" className="text-sm font-medium bg-white text-black px-4 py-2 rounded-full hover:bg-gray-200 transition-colors flex items-center gap-2">
                                Get Started
                                <Sparkles className="w-4 h-4" />
                            </Link>
                        </>
                    ) : location.pathname !== '/' && !isAuthPage ? (
                        <div className="flex items-center gap-4">
                            <div className="hidden sm:flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1.5">
                                <div className="flex items-center gap-1.5">
                                    <span className="text-xs font-mono text-emerald-400">{usedIdeas}</span>
                                    <span className="text-xs text-slate-500">/</span>
                                    <span className="text-xs font-mono text-slate-400">{totalIdeas} ideas</span>
                                </div>
                                <div className="w-16 h-1 bg-slate-700 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full rounded-full transition-all duration-300"
                                        style={{
                                            width: `${(usedIdeas/totalIdeas)*100}%`,
                                            background: usedIdeas/totalIdeas < 0.6 
                                                ? "#10B981" 
                                                : usedIdeas/totalIdeas < 0.85 
                                                    ? "#F59E0B" 
                                                    : "#EF4444"
                                        }}
                                    />
                                </div>
                            </div>
                            <UserButton afterSignOutUrl="/" />
                        </div>
                    ) : null}
                </div>
            </div>
        </nav>
    );
}
