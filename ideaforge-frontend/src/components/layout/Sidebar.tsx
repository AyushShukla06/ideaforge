import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Sparkles, Clock, Settings } from 'lucide-react';
import clsx from 'clsx';

export default function Sidebar() {
    const links = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Generate Idea', path: '/generate', icon: Sparkles },
        { name: 'Idea History', path: '/history', icon: Clock },
        //  { name: 'Saved / Starred', path: '/saved', icon: Star },
        { name: 'Settings', path: '/settings', icon: Settings },
        //  { name: 'Billing', path: '/billing', icon: CreditCard },
    ];

    return (
        <aside className="hidden md:flex flex-col w-64 border-r border-border bg-surface h-[calc(100vh-4rem)] p-4">
            <div className="flex-1 space-y-1">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                            clsx(
                                'flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors text-sm',
                                isActive
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-text-secondary hover:bg-white/5 hover:text-white'
                            )
                        }
                    >
                        <link.icon className={clsx("w-5 h-5")} />
                        {link.name}
                    </NavLink>
                ))}
            </div>

            <div className="mt-auto p-4 rounded-xl bg-gradient-to-br from-primary/20 to-surface border border-primary/20">
                <h4 className="text-sm font-medium text-white mb-1">Pro Plan</h4>
                <p className="text-xs text-text-secondary mb-3">12/50 ideas generated</p>
                <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-1/4 rounded-full"></div>
                </div>
                <button className="w-full mt-3 text-xs font-medium text-black bg-white py-1.5 rounded-md hover:bg-gray-200 transition-colors">
                    Upgrade Plan
                </button>
            </div>
        </aside>
    );
}
