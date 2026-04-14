import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { User, Shield, CreditCard, LogOut, UploadCloud } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ProfileSettings() {
    const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'billing'>('profile');
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/auth');
    };

    return (
        <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Settings</h1>
                <p className="text-text-secondary">Manage your account settings and preferences.</p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Settings Navigation */}
                <div className="w-full md:w-64 shrink-0 flex flex-row md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0">
                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${activeTab === 'profile' ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
                    >
                        <User className="w-4 h-4" /> Profile Profile
                    </button>
                    <button
                        onClick={() => setActiveTab('security')}
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${activeTab === 'security' ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
                    >
                        <Shield className="w-4 h-4" /> Security
                    </button>
                    <button
                        onClick={() => setActiveTab('billing')}
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${activeTab === 'billing' ? 'bg-primary/10 text-primary' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
                    >
                        <CreditCard className="w-4 h-4" /> Subscription & Billing
                    </button>

                    <div className="hidden md:block w-full h-px bg-border my-2"></div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-500/10 transition-colors whitespace-nowrap"
                    >
                        <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 w-full max-w-2xl text-left">
                    {activeTab === 'profile' && (
                        <div className="space-y-6 animate-in fade-in duration-300">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Profile Details</CardTitle>
                                    <CardDescription>Update your personal information.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center gap-6">
                                        <div className="relative group cursor-pointer">
                                            <div className="w-20 h-20 rounded-full bg-surface border border-border flex items-center justify-center overflow-hidden">
                                                <span className="text-2xl font-bold text-text-secondary group-hover:opacity-10 transition-opacity">JD</span>
                                            </div>
                                            <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                <UploadCloud className="w-6 h-6 text-white" />
                                            </div>
                                        </div>
                                        <div>
                                            <Button variant="outline" size="sm">Upload new picture</Button>
                                        </div>
                                    </div>

                                    <div className="grid gap-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <Input label="First Name" defaultValue="John" />
                                            <Input label="Last Name" defaultValue="Doe" />
                                        </div>
                                        <Input label="Email Address" defaultValue="john@example.com" disabled />
                                        <p className="text-xs text-text-secondary">Email address cannot be changed. Contact support if you need to update it.</p>
                                    </div>
                                </CardContent>
                                <CardFooter className="border-t border-border pt-6 justify-end">
                                    <Button>Save Changes</Button>
                                </CardFooter>
                            </Card>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="space-y-6 animate-in fade-in duration-300">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Change Password</CardTitle>
                                    <CardDescription>Ensure your account is using a long, random password to stay secure.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <Input label="Current Password" type="password" />
                                    <Input label="New Password" type="password" />
                                    <Input label="Confirm New Password" type="password" />
                                </CardContent>
                                <CardFooter className="border-t border-border pt-6 justify-end">
                                    <Button>Update Password</Button>
                                </CardFooter>
                            </Card>
                        </div>
                    )}

                    {activeTab === 'billing' && (
                        <div className="space-y-6 animate-in fade-in duration-300">
                            <Card className="border-primary/50 bg-primary/5">
                                <CardHeader>
                                    <CardTitle className="text-primary flex items-center gap-2">
                                        Pro Plan <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary/20 text-primary uppercase inline-block">Active</span>
                                    </CardTitle>
                                    <CardDescription>You are currently on the Pro tier.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="flex items-end gap-1">
                                            <span className="text-4xl font-bold">$29</span>
                                            <span className="text-text-secondary mb-1">/ month</span>
                                        </div>

                                        <div className="pt-4 border-t border-border/50">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-sm font-medium">Idea Generation Usage</span>
                                                <span className="text-sm text-text-secondary">12 / Unlimited</span>
                                            </div>
                                            <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden">
                                                <div className="h-full bg-primary w-1/4 rounded-full"></div>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter className="border-t border-border/50 pt-6 flex justify-between items-center">
                                    <button className="text-sm text-text-secondary hover:text-white transition-colors underline decoration-border underline-offset-4">
                                        Cancel Subscription
                                    </button>
                                    <Button variant="outline">Manage Billing via Stripe</Button>
                                </CardFooter>
                            </Card>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
