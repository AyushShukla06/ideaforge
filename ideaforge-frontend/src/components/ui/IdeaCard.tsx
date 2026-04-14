import { forwardRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './Card';
import { Badge } from './Badge';
import { Star, Clock, ChevronRight } from 'lucide-react';
import { cn } from './Button';

export interface IdeaCardProps {
    title: string;
    tagline: string;
    industry: string;
    date: string;
    isStarred?: boolean;
    onClick?: () => void;
    className?: string;
}

export const IdeaCard = forwardRef<HTMLDivElement, IdeaCardProps>(
    ({ title, tagline, industry, date, isStarred = false, onClick, className }, ref) => {
        return (
            <Card
                ref={ref}
                className={cn(
                    'group cursor-pointer border-white/5 bg-surface/20 glass-effect backdrop-blur-md overflow-hidden hover:border-primary/30 transition-all duration-500 hover:-translate-y-1.5 shadow-xl hover:shadow-primary/5',
                    className
                )}
                onClick={onClick}
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <CardHeader className="pb-3">
                    <div className="flex justify-between items-start gap-3">
                        <div className="flex flex-col gap-3">
                            <Badge variant="outline" className="w-fit bg-primary/5 border-primary/20 text-primary text-[9px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-lg">
                                {industry}
                            </Badge>
                            <CardTitle className="text-2xl font-black italic tracking-tighter text-white group-hover:text-primary transition-colors duration-300">
                                {title}
                            </CardTitle>
                        </div>
                        <button
                            className="p-2 -mr-1 -mt-1 rounded-xl bg-white/[0.03] border border-white/5 hover:bg-primary/10 hover:border-primary/20 transition-all duration-300 group/star"
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        >
                            <Star
                                className={cn('w-4 h-4 transition-all duration-300', isStarred ? 'fill-primary text-primary scale-110' : 'text-text-secondary group-hover/star:text-primary')}
                            />
                        </button>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <p className="text-text-secondary leading-relaxed font-medium line-clamp-2">
                        {tagline}
                    </p>

                    <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-black uppercase tracking-widest text-text-secondary">
                        <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-primary/60" />
                            {date}
                        </div>
                        <div className="flex items-center gap-1.5 text-primary opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                            Inspect <ChevronRight className="w-4 h-4" />
                        </div>
                    </div>
                </CardContent>
            </Card>
        );
    }
);

IdeaCard.displayName = 'IdeaCard';
