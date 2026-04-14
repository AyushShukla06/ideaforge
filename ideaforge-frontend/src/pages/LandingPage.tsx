import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card';
import { Sparkles, BrainCircuit, Target, Lightbulb, Compass, Zap, Workflow, BarChart3, Globe, Shield, Rocket } from 'lucide-react';

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background selection:bg-primary/30">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden mesh-gradient">
                {/* Dynamic Background Elements */}
                <div className="absolute top-20 left-[10%] w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-10 right-[15%] w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] animate-float"></div>

                {/* Floating Glass Cards - Pure Aesthetic Decor */}
                <div className="absolute top-40 right-[10%] w-48 h-48 glass-effect rounded-2xl rotate-12 opacity-40 hidden xl:block animate-float-delayed"></div>
                <div className="absolute bottom-40 left-[5%] w-32 h-32 glass-effect rounded-full rotate-[-12deg] opacity-30 hidden xl:block animate-float"></div>

                <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                    <div className="flex flex-col gap-8 items-start text-left max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-2 backdrop-blur-md animate-in fade-in slide-in-from-left-4 duration-1000">
                            <Sparkles className="w-4 h-4" />
                            <span className="tracking-wider uppercase">v2.4 Engine Now Live</span>
                        </div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white leading-[0.95] animate-in fade-in slide-in-from-bottom-8 duration-1000">
                            Forge Your Next <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-blue-500 italic text-glow">
                                Startup Empire.
                            </span>
                        </h1>
                        <p className="text-lg md:text-2xl text-text-secondary leading-relaxed max-w-xl animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
                            Stop wondering what to build. Our AI engine synthesizes market gaps, your personal skills, and real-time trends into validated product blueprints.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto mt-8 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-400">
                            <Link to="/auth">
                                <Button size="lg" className="w-full sm:w-auto text-lg px-10 h-16 shadow-2xl shadow-primary/30 group">
                                    ✦ Generate My First Idea — Free <Rocket className="w-5 h-5 ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </Button>
                            </Link>
                            <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-10 h-16 glass-effect border-white/10 text-white">
                                View Samples
                            </Button>
                        </div>

                        <div className="mt-10 flex items-center justify-center lg:justify-start gap-8 flex-wrap animate-in fade-in slide-in-from-bottom-20 duration-1000 delay-500">
                          <div className="flex items-center gap-1.5">
                            <span className="text-2xl font-bold font-mono text-slate-100">4,200+</span>
                            <span className="text-sm text-slate-500">Founders</span>
                          </div>
                          <div className="w-px h-8 bg-slate-700" />
                          <div className="flex items-center gap-1.5">
                            <span className="text-2xl font-bold font-mono text-slate-100">18,400+</span>
                            <span className="text-sm text-slate-500">Blueprints</span>
                          </div>
                          <div className="w-px h-8 bg-slate-700 hidden sm:block" />
                          <div className="flex items-center gap-1.5 w-full justify-center lg:justify-start sm:w-auto mt-2 sm:mt-0">
                            <span className="text-yellow-400 text-sm">⭐⭐⭐⭐⭐</span>
                            <span className="text-slate-500 text-sm ml-2">4.9/5 from early founders</span>
                          </div>
                        </div>
                    </div>

                    <div className="relative lg:block hidden animate-in fade-in slide-in-from-right-8 duration-1000 delay-300">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-purple-600/30 blur-[100px] rounded-full scale-110"></div>
                        <div className="relative bg-[#0F0F12]/80 border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-8 glass-effect backdrop-blur-2xl">
                            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                                </div>
                                <span className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em]">Live Analysis Active</span>
                            </div>
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <div className="h-4 bg-primary/20 rounded-full w-1/3 animate-pulse"></div>
                                    <div className="h-4 bg-white/5 rounded-full w-full"></div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="h-24 bg-white/5 rounded-xl border border-white/5 p-4 flex flex-col justify-end">
                                        <div className="w-8 h-8 rounded bg-primary/20 mb-2"></div>
                                        <div className="h-2 bg-white/20 rounded-full w-2/3"></div>
                                    </div>
                                    <div className="h-24 bg-white/5 rounded-xl border border-white/5 p-4 flex flex-col justify-end">
                                        <div className="w-8 h-8 rounded bg-purple-500/20 mb-2"></div>
                                        <div className="h-2 bg-white/20 rounded-full w-1/2"></div>
                                    </div>
                                </div>
                                <div className="h-32 bg-primary/10 rounded-xl border border-primary/20 flex flex-col items-center justify-center gap-3">
                                    <BrainCircuit className="w-10 h-10 text-primary" />
                                    <div className="h-2 bg-primary/40 rounded-full w-1/2"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Bar */}
            <section className="py-12 border-b border-white/5 bg-background relative z-20">
                <div className="container-custom flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                    <span className="text-xl font-black italic tracking-tighter">Y-COMBINATOR</span>
                    <span className="text-xl font-black italic tracking-tighter">TECHSTARS</span>
                    <span className="text-xl font-black italic tracking-tighter">SEQUOIA</span>
                    <span className="text-xl font-black italic tracking-tighter">ANDREESSEN</span>
                    <span className="text-xl font-black italic tracking-tighter">GENERAL CATALYST</span>
                </div>
            </section>

            {/* Problem Section */}
            <section className="py-32 relative overflow-hidden">
                <div className="container-custom relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest mb-6">
                            Problem Identification
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">Stop Wasting Your <br /><span className="text-red-500 line-through">Most Precious Asset.</span></h2>
                        <p className="text-xl text-text-secondary leading-relaxed">
                            Building a startup is hard enough. Don't waste months building a solution in search of a problem.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-10">
                        <Card className="bg-surface/30 border-white/5 glass-effect group hover:border-red-500/40 transition-all duration-500">
                            <CardHeader className="p-8">
                                <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6 border border-red-500/20 group-hover:scale-110 group-hover:bg-red-500/20 transition-all">
                                    <Target className="w-7 h-7 text-red-400" />
                                </div>
                                <CardTitle className="text-2xl font-bold mb-4">Idea Paralysis</CardTitle>
                                <CardDescription className="text-base leading-relaxed">Drowning in a sea of mediocre ideas without the data-backed conviction to execute on the right one.</CardDescription>
                            </CardHeader>
                        </Card>
                        <Card className="bg-surface/30 border-white/5 glass-effect group hover:border-orange-500/40 transition-all duration-500">
                            <CardHeader className="p-8">
                                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-6 border border-orange-500/20 group-hover:scale-110 group-hover:bg-orange-500/20 transition-all">
                                    <Compass className="w-7 h-7 text-orange-400" />
                                </div>
                                <CardTitle className="text-2xl font-bold mb-4">Market Mismatch</CardTitle>
                                <CardDescription className="text-base leading-relaxed">Shipping features without understanding the deep emotional or financial pain of the end user.</CardDescription>
                            </CardHeader>
                        </Card>
                        <Card className="bg-surface/30 border-white/5 glass-effect group hover:border-purple-500/40 transition-all duration-500">
                            <CardHeader className="p-8">
                                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 border border-purple-500/20 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all">
                                    <Lightbulb className="w-7 h-7 text-purple-400" />
                                </div>
                                <CardTitle className="text-2xl font-bold mb-4">Validation Debt</CardTitle>
                                <CardDescription className="text-base leading-relaxed">Building a technical fortress before validating if anyone actually has the key to the front door.</CardDescription>
                            </CardHeader>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Feature Grid - The Solution */}
            <section className="py-32 bg-surface/20 border-y border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full scale-150 transform translate-y-1/2"></div>
                <div className="container-custom relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                                The Engine
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">Everything You Need <br />to Ship with Confidence.</h2>
                        </div>
                        <p className="text-lg text-text-secondary max-w-sm">From context to blueprint in under 30 seconds.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { icon: BrainCircuit, title: "Market Gap Analysis", desc: "Our AI identifies underserviced niches and emerging shifts in consumer behavior." },
                            { icon: Target, title: "Unfair Advantages", desc: "Strategic mapping of your specific skills to the competitive landscape of the idea." },
                            { icon: Workflow, title: "Recursive Tech Stacks", desc: "Full development scaffolding tailored to your engineering level and production speed." },
                            { icon: BarChart3, title: "Monetization V1", desc: "Validated pricing models matched against real-world competitor revenue data." },
                            { icon: Globe, title: "Distribution Roadmap", desc: "Non-obvious channels to reach your first 1,000 customers without burning ad spend." },
                            { icon: Shield, title: "Validation Protocol", desc: "Step-by-step experiment designs to test core assumptions before writing code." },
                        ].map((feature, i) => (
                            <div key={i} className="p-10 rounded-3xl border border-white/5 bg-surface/50 glass-effect hover:border-primary/50 hover:bg-white/5 transition-all group overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/10 transition-colors"></div>
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8 border border-primary/20 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(17,212,131,0.2)] transition-all">
                                    <feature.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4 italic tracking-tight">{feature.title}</h3>
                                <p className="text-base text-text-secondary leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="py-32">
                <div className="container-custom">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-xs font-bold uppercase tracking-widest mb-6">
                            Investment
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-white italic mb-4">Scale Your Vision.</h2>
                        <p className="text-xl text-text-secondary">Choose the tier that matches your entrepreneurial ambition.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {/* Starter Tier */}
                        <Card className="flex flex-col bg-surface/20 border-white/5 glass-effect group hover:border-white/20 transition-all duration-500 hover:-translate-y-2">
                            <CardHeader className="p-8 pb-4">
                                <CardTitle className="text-xl font-bold text-text-secondary group-hover:text-white transition-colors mb-4">Starter</CardTitle>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-5xl font-black text-white tracking-tighter">₹0</span>
                                    <span className="text-text-secondary font-medium lowercase tracking-tighter">/ Forever</span>
                                </div>
                            </CardHeader>
                            <CardContent className="p-8 pt-0 flex-1">
                                <div className="h-px bg-white/5 my-8"></div>
                                <ul className="space-y-4">
                                    <li className="flex items-center gap-3 text-text-secondary font-medium"><div className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors"></div> 3 AI Blueprints / Month</li>
                                    <li className="flex items-center gap-3 text-text-secondary font-medium"><div className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors"></div> Basic Market Summary</li>
                                    <li className="flex items-center gap-3 text-text-secondary/30 font-medium line-through decoration-white/10 italic"><div className="w-1.5 h-1.5 rounded-full bg-white/10"></div> PDF Blueprint Export</li>
                                </ul>
                            </CardContent>
                            <div className="p-8 pt-0 mt-auto">
                                <Button className="w-full h-12 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl font-bold uppercase tracking-widest text-xs" variant="outline">Forge Now</Button>
                            </div>
                        </Card>

                        {/* Pro Tier */}
                        <Card className="flex flex-col bg-surface/40 border-primary/50 glass-effect relative scale-105 shadow-[0_0_50px_rgba(17,212,131,0.15)] group hover:-translate-y-2 transition-all duration-500">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-black text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg shadow-primary/20">Recommended</div>
                            <CardHeader className="p-10 pb-4">
                                <CardTitle className="text-xl font-bold text-primary mb-4 italic">Pro Builder</CardTitle>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-6xl font-black text-white tracking-tighter">₹1,999</span>
                                    <span className="text-primary/70 font-bold lowercase tracking-tighter">/ Month</span>
                                </div>
                            </CardHeader>
                            <CardContent className="p-10 pt-0 flex-1">
                                <div className="h-px bg-primary/20 my-8"></div>
                                <ul className="space-y-4">
                                    <li className="flex items-center gap-3 text-white font-bold animate-in slide-in-from-left duration-300"><Zap className="w-4 h-4 text-primary" /> Unlimited AI Generations</li>
                                    <li className="flex items-center gap-3 text-white font-bold animate-in slide-in-from-left duration-500"><Zap className="w-4 h-4 text-primary" /> Deep Strategic Analysis</li>
                                    <li className="flex items-center gap-3 text-white font-bold animate-in slide-in-from-left duration-700"><Zap className="w-4 h-4 text-primary" /> Multi-Format Exports</li>
                                    <li className="flex items-center gap-3 text-white font-bold animate-in slide-in-from-left duration-1000"><Zap className="w-4 h-4 text-primary" /> Ad-Free Distribution Network</li>
                                </ul>
                            </CardContent>
                            <div className="p-10 pt-0 mt-auto">
                                <Button className="w-full h-14 bg-primary text-black hover:scale-[1.02] active:scale-[0.98] transition-all rounded-xl font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20">Ascend to Pro</Button>
                            </div>
                        </Card>

                        {/* Agency Tier */}
                        <Card className="flex flex-col bg-surface/20 border-white/5 glass-effect group hover:border-white/20 transition-all duration-500 hover:-translate-y-2">
                            <CardHeader className="p-8 pb-4">
                                <CardTitle className="text-xl font-bold text-text-secondary group-hover:text-white transition-colors mb-4">Venture Studio</CardTitle>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-5xl font-black text-white tracking-tighter">₹8,499</span>
                                    <span className="text-text-secondary font-medium lowercase tracking-tighter">/ Month</span>
                                </div>
                            </CardHeader>
                            <CardContent className="p-8 pt-0 flex-1">
                                <div className="h-px bg-white/5 my-8"></div>
                                <ul className="space-y-4">
                                    <li className="flex items-center gap-3 text-text-secondary font-medium"><div className="w-1.5 h-1.5 rounded-full bg-blue-500/50 group-hover:bg-blue-500 transition-colors"></div> White-Label Export</li>
                                    <li className="flex items-center gap-3 text-text-secondary font-medium"><div className="w-1.5 h-1.5 rounded-full bg-blue-500/50 group-hover:bg-blue-500 transition-colors"></div> API Integration Access</li>
                                    <li className="flex items-center gap-3 text-text-secondary font-medium"><div className="w-1.5 h-1.5 rounded-full bg-blue-500/50 group-hover:bg-blue-500 transition-colors"></div> Personalized Onboarding</li>
                                </ul>
                            </CardContent>
                            <div className="p-8 pt-0 mt-auto">
                                <Button className="w-full h-12 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl font-bold uppercase tracking-widest text-xs" variant="outline">Contact Sales</Button>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-40 relative overflow-hidden">
                <div className="absolute inset-0 mesh-gradient opacity-30"></div>
                <div className="container-custom relative z-10 text-center">
                    <h2 className="text-5xl md:text-8xl font-black text-white italic mb-12 animate-pulse tracking-tighter">THE FUTURE IS FORGED.</h2>
                    <Link to="/auth">
                        <Button size="lg" className="h-20 px-16 text-xl rounded-2xl shadow-[0_0_50px_rgba(17,212,131,0.3)]">Get Started Today</Button>
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 border-t border-white/5 bg-background mt-auto">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
                        <div className="flex flex-col gap-6 max-w-sm">
                            <Link to="/" className="flex items-center gap-2 group">
                                <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
                                    <BrainCircuit className="h-8 w-8 text-primary" />
                                </div>
                                <span className="text-2xl font-black tracking-tighter text-white italic">IdeaForge<span className="text-primary">.ai</span></span>
                            </Link>
                            <p className="text-text-secondary leading-relaxed font-medium">
                                The strategic engine for the next generation of software entrepreneurs and venture studios.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
                            <div className="flex flex-col gap-6">
                                <h4 className="text-white font-black uppercase tracking-widest text-xs">Product</h4>
                                <a href="#" className="text-text-secondary hover:text-primary transition-colors font-medium">Engine v2.4</a>
                                <a href="#" className="text-text-secondary hover:text-primary transition-colors font-medium">Pricing</a>
                                <a href="#" className="text-text-secondary hover:text-primary transition-colors font-medium">Samples</a>
                            </div>
                            <div className="flex flex-col gap-6">
                                <h4 className="text-white font-black uppercase tracking-widest text-xs">Resources</h4>
                                <a href="#" className="text-text-secondary hover:text-primary transition-colors font-medium">Documentation</a>
                                <a href="#" className="text-text-secondary hover:text-primary transition-colors font-medium">API Specs</a>
                                <a href="#" className="text-text-secondary hover:text-primary transition-colors font-medium">Blog</a>
                            </div>
                            <div className="flex flex-col gap-6">
                                <h4 className="text-white font-black uppercase tracking-widest text-xs">Social</h4>
                                <a href="#" className="text-text-secondary hover:text-primary transition-colors font-medium">X / Twitter</a>
                                <a href="#" className="text-text-secondary hover:text-primary transition-colors font-medium">LinkedIn</a>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5 text-sm text-text-secondary/50 font-bold uppercase tracking-widest">
                        <span>© 2026 IdeaForge AI. All Rights Reserved.</span>
                        <div className="flex gap-8">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
