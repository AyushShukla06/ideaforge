import { motion, AnimatePresence } from 'framer-motion';
import {
    Calculator,
    Stethoscope,
    Code2,
    Briefcase,
    PenTool,
    GraduationCap,
    ShoppingCart,
    Truck,
    Users2,
    ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
    { name: 'Accounting', icon: Calculator, color: '#F87171' },
    { name: 'Healthcare', icon: Stethoscope, color: '#34D399' },
    { name: 'Technology', icon: Code2, color: '#60A5FA' },
    { name: 'Management', icon: Briefcase, color: '#FBBF24' },
    { name: 'Creative', icon: PenTool, color: '#A78BFA' },
    { name: 'Education', icon: GraduationCap, color: '#F472B6' },
    { name: 'Retail', icon: ShoppingCart, color: '#FB923C' },
    { name: 'Logistics', icon: Truck, color: '#2DD4BF' },
    { name: 'Marketing', icon: Users2, color: '#818CF8' },
];

export default function SampleResumesMenu({ isOpen }: { isOpen: boolean }) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full left-0 mt-2 w-[600px] bg-[#0F0F12] border border-[#23262F] rounded-2xl shadow-2xl overflow-hidden z-50 p-6 flex gap-8"
                >
                    {/* Left Column: Categories Grid */}
                    <div className="flex-1">
                        <h4 className="text-xs font-bold uppercase tracking-widest text-text-secondary mb-4 px-2">
                            Browse by Industry
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                            {categories.map((category) => (
                                <Link
                                    key={category.name}
                                    to={`/samples/${category.name.toLowerCase()}`}
                                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#161F33] transition-colors group"
                                >
                                    <div
                                        className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                                        style={{ backgroundColor: `${category.color}15` }}
                                    >
                                        <category.icon size={20} style={{ color: category.color }} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-semibold text-white group-hover:text-primary transition-colors">
                                            {category.name}
                                        </span>
                                        <span className="text-[10px] text-text-secondary">
                                            View Templates
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Featured Card */}
                    <div className="w-[220px] bg-gradient-to-br from-[#7C3AED] to-[#4F46E5] rounded-xl p-6 flex flex-col justify-between relative overflow-hidden group pointer-events-auto">
                        {/* Abstract stack shapes */}
                        <div className="absolute top-[-20px] right-[-20px] w-24 h-32 bg-white/10 rounded-lg rotate-12 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        <div className="absolute top-[-10px] right-[-30px] w-24 h-32 bg-white/5 rounded-lg rotate-12 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2" />

                        <div className="relative z-10">
                            <h3 className="text-2xl font-black text-white leading-tight mb-2 italic">
                                EXPLORE<br />ALL<br />SAMPLES.
                            </h3>
                            <p className="text-white/70 text-xs font-medium">
                                100+ proven layouts for high-impact roles.
                            </p>
                        </div>

                        <Link
                            to="/samples"
                            className="relative z-10 flex items-center justify-center gap-2 bg-white text-black py-2.5 rounded-lg font-bold text-xs uppercase tracking-tighter hover:bg-gray-100 transition-all"
                        >
                            Browse Library
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
