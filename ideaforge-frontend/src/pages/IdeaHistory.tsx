import { IdeaCard } from '../components/ui/IdeaCard';
import { Select } from '../components/ui/Select';
import { Input } from '../components/ui/Input';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function IdeaHistory() {
    const allIdeas = [
        { id: "1", title: "SyncWorkspace", tagline: "Unified workspace aggregator for product teams.", industry: "B2B SaaS", date: "2 hours ago", isStarred: true },
        { id: "2", title: "FlowState AI", tagline: "Context-aware AI assistant that automates meeting notes.", industry: "Productivity", date: "1 day ago", isStarred: false },
        { id: "3", title: "MicroMentor", tagline: "Marketplace connecting junior devs with senior engineers.", industry: "EdTech", date: "3 days ago", isStarred: false },
        { id: "4", title: "HealthSync API", tagline: "Universal API routing for fragmented healthcare EHR systems.", industry: "Healthcare", date: "1 week ago", isStarred: true },
        { id: "5", title: "CreatorLedger", tagline: "Automated tax and expense tracking built for YouTube creators.", industry: "Fintech", date: "2 weeks ago", isStarred: false },
        { id: "6", title: "EcoPackaging Hub", tagline: "B2B marketplace connecting D2C brands with sustainable packaging.", industry: "E-commerce", date: "1 month ago", isStarred: false },
    ];

    return (
        <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Idea History</h1>
                <p className="text-text-secondary">Browse, filter, and review all startup blueprints you've generated.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-between items-end bg-surface/30 p-4 rounded-xl border border-border">
                <div className="w-full sm:max-w-md relative">
                    <Input placeholder="Search ideas..." className="pl-10" />
                    <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <Select
                        className="w-full sm:w-[160px]"
                        options={[
                            { label: 'All Industries', value: 'all' },
                            { label: 'B2B SaaS', value: 'b2b-saas' },
                            { label: 'Fintech', value: 'fintech' },
                            { label: 'Healthcare', value: 'healthcare' },
                        ]}
                        value="all"
                        onChange={() => { }}
                    />
                    <Select
                        className="w-full sm:w-[140px]"
                        options={[
                            { label: 'Recent First', value: 'recent' },
                            { label: 'Oldest First', value: 'oldest' },
                            { label: 'Starred Only', value: 'starred' },
                        ]}
                        value="recent"
                        onChange={() => { }}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {allIdeas.map(idea => (
                    <Link key={idea.id} to={`/idea/${idea.id}`} className="block h-full">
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
            </div>
        </div>
    );
}
