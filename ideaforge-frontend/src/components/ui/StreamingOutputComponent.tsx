import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './Card';
import { Loader2, CheckCircle2 } from 'lucide-react';

interface StreamPhase {
    id: string;
    title: string;
    content: string;
}

interface StreamingOutputProps {
    isGenerating: boolean;
    onComplete?: () => void;
}

export function StreamingOutputComponent({ isGenerating, onComplete }: StreamingOutputProps) {
    const [phases, setPhases] = useState<StreamPhase[]>([]);
    const [activePhaseId, setActivePhaseId] = useState<string | null>(null);

    // Simulated streaming content
    const dummyPhases: StreamPhase[] = [
        { id: '1', title: 'Analyzing Market Trends', content: 'Identifying high-growth sectors in B2B SaaS...' },
        { id: '2', title: 'Synthesizing Problem', content: 'Found critical gap: Teams spend 30% of time switching contexts.' },
        { id: '3', title: 'Formulating Solution', content: 'Unified workspace aggregator with deep tool integrations.' },
        { id: '4', title: 'Defining Target Audience', content: 'Mid-market product and engineering teams (50-500 employees).' },
        { id: '5', title: 'Structuring MVP Features', content: 'Universal search, cross-app notifications, and context-aware shortcuts.' }
    ];

    useEffect(() => {
        if (!isGenerating) {
            setPhases([]);
            setActivePhaseId(null);
            return;
        }

        let currentIndex = 0;
        setPhases([]);

        const interval = setInterval(() => {
            if (currentIndex < dummyPhases.length) {
                const currentPhase = dummyPhases[currentIndex];
                setActivePhaseId(currentPhase.id);

                setPhases(prev => [...prev, { ...currentPhase, content: '' }]);

                // Simulate typing effect
                let charIndex = 0;
                const typeInterval = setInterval(() => {
                    if (charIndex <= currentPhase.content.length) {
                        setPhases(prev => {
                            const newPhases = [...prev];
                            newPhases[newPhases.length - 1].content = currentPhase.content.slice(0, charIndex);
                            return newPhases;
                        });
                        charIndex++;
                    } else {
                        clearInterval(typeInterval);
                    }
                }, 15); // Fast typing speed

                currentIndex++;
            } else {
                clearInterval(interval);
                setActivePhaseId(null);
                if (onComplete) onComplete();
            }
        }, 1500); // Time between phases

        return () => clearInterval(interval);
    }, [isGenerating, onComplete]);

    if (!isGenerating && phases.length === 0) return null;

    return (
        <div className="flex flex-col gap-4 mt-8 w-full max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-2">
                {activePhaseId ? (
                    <Loader2 className="w-5 h-5 text-primary animate-spin" />
                ) : (
                    <CheckCircle2 className="w-5 h-5 text-success" />
                )}
                <h3 className="text-lg font-semibold text-white">
                    {activePhaseId ? 'Generating Idea...' : 'Generation Complete'}
                </h3>
            </div>

            <div className="flex flex-col gap-3">
                {phases.map((phase) => {
                    const isActive = phase.id === activePhaseId;
                    return (
                        <Card key={phase.id} className={`transition-all duration-300 ${isActive ? 'border-primary shadow-lg shadow-primary/10' : 'opacity-80'}`}>
                            <CardHeader className="py-3 px-4 flex flex-row items-center gap-3">
                                {isActive ? (
                                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                ) : (
                                    <div className="w-2 h-2 rounded-full bg-success" />
                                )}
                                <CardTitle className="text-sm font-medium">{phase.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="px-4 pb-4 pt-0">
                                <p className="text-sm text-text-secondary leading-relaxed">
                                    {phase.content}
                                    {isActive && <span className="inline-block w-1.5 h-4 ml-1 bg-primary animate-pulse align-middle" />}
                                </p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
