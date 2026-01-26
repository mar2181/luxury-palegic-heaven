import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sun, Anchor, Compass, MapPin } from 'lucide-react';

export const Dashboard: React.FC<{ onNavigate?: (tab: string) => void }> = ({ onNavigate }) => {
    const [score] = useState(8.2); // Mocked for exact alignment

    return (
        <div className="relative min-h-[110vh] flex flex-col gap-10 pb-40 overflow-hidden">
            {/* Cinematic Background */}
            <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
                <img
                    src="file:///C:/Users/mario/.gemini/antigravity/brain/548c8b3a-3068-466a-a53d-d0c569c195fe/oceanic_underwater_luxury_bg_v2_1769426648660.png"
                    className="h-full w-full object-cover scale-105 opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#010413]/40 via-transparent to-[#010413]" />
            </div>

            {/* Header: Branding */}
            <header className="relative z-10 flex flex-col items-center pt-8">
                <div className="flex flex-col items-center gap-2">
                    <div className="h-10 w-10 glass-dark rounded-full flex items-center justify-center border-primary-gold/20 shadow-[0_0_15px_rgba(229,193,0,0.3)]">
                        <Anchor size={20} className="text-primary-gold" />
                    </div>
                    <h1 className="text-2xl font-black tracking-[0.15em] text-primary-gold uppercase drop-shadow-lg">
                        Pelagic Heaven
                    </h1>
                </div>
            </header>

            {/* Main Forecast Gauge */}
            <section className="relative z-10 flex flex-col items-center justify-center px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative flex items-center justify-center h-[300px] w-[300px]"
                >
                    {/* Glowing Rings */}
                    <div className="absolute h-full w-full rounded-full border-[10px] border-white/5" />
                    <div className="absolute h-full w-full rounded-full border-[12px] border-primary-gold/20 neon-gold pulse-gold" />

                    <svg className="absolute h-full w-full rotate-[-90deg]">
                        <motion.circle
                            cx="150"
                            cy="150"
                            r="140"
                            fill="none"
                            stroke="var(--color-primary-gold)"
                            strokeWidth="10"
                            strokeDasharray="880"
                            initial={{ strokeDashoffset: 880 }}
                            animate={{ strokeDashoffset: 880 - (880 * (score / 10)) }}
                            transition={{ duration: 2, ease: "easeOut" }}
                            strokeLinecap="round"
                            className="drop-shadow-[0_0_15px_rgba(229,193,0,0.8)]"
                        />
                    </svg>

                    {/* Gauge Interior */}
                    <div className="flex flex-col items-center text-center">
                        <span className="text-[12px] font-bold text-white/50 uppercase tracking-[3px] mb-2">Fishing Forecast</span>
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-7xl font-black text-white tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                        >
                            {score.toFixed(1)}
                        </motion.span>
                    </div>

                    {/* Wavy Water Animation */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[160px] h-12 overflow-hidden opacity-50">
                        <motion.div
                            animate={{ x: [-20, 0, -20] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="flex gap-0"
                        >
                            <svg width="200" height="40" viewBox="0 0 200 40" className="text-primary-blue fill-current">
                                <path d="M0 20 Q50 0, 100 20 T200 20 V40 H0 Z" />
                            </svg>
                            <svg width="200" height="40" viewBox="0 0 200 40" className="text-primary-blue fill-current">
                                <path d="M0 20 Q50 40, 100 20 T200 20 V40 H0 Z" opacity="0.5" />
                            </svg>
                        </motion.div>
                    </div>

                    {/* Gauge Pointer */}
                    <motion.div
                        initial={{ rotate: -90 }}
                        animate={{ rotate: 45 }}
                        className="absolute h-[140px] w-1 bg-gradient-to-t from-transparent via-primary-blue to-primary-blue origin-bottom bottom-1/2 rounded-full neon-blue"
                    />
                </motion.div>
            </section>

            {/* Action Components Grid */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 px-6">
                {/* Solunar Card */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-[10px] font-black text-white uppercase tracking-[3px]">Solunar Forecast</h3>
                        <Sun size={14} className="text-primary-gold" />
                    </div>

                    <div className="relative h-24 mb-6">
                        {/* Arc visualization */}
                        <svg viewBox="0 0 100 50" className="w-full h-full text-white/5">
                            <path d="M10,40 Q50,0 90,40" fill="none" stroke="currentColor" strokeWidth="4" />
                            <circle cx="50" cy="15" r="4" className="text-primary-gold fill-current neon-gold" />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center pt-8">
                            <div className="flex flex-col items-center">
                                <span className="text-[9px] font-black text-white/40 uppercase mb-1">Peak</span>
                                <span className="text-xl font-black text-white tracking-tight">1:10 AM</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-4">
                        <div className="flex flex-col gap-1">
                            <span className="text-primary-gold text-[8px] font-black uppercase tracking-widest text-center">Major</span>
                            <div className="h-1 w-full bg-primary-gold rounded-full" />
                            <span className="text-[10px] font-bold text-white/60 text-center">2:00 AM</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-primary-blue text-[8px] font-black uppercase tracking-widest text-center">Minor</span>
                            <div className="h-1 w-full bg-primary-blue/30 rounded-full" />
                            <span className="text-[10px] font-bold text-white/60 text-center">7:00 PM</span>
                        </div>
                    </div>
                </motion.div>

                {/* Recent Catches Card */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card flex flex-col"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-[10px] font-black text-white uppercase tracking-[3px]">Recent Catches</h3>
                        <Compass size={14} className="text-primary-blue" />
                    </div>

                    <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                        {[
                            { name: 'Tuna', weight: '3.50 kg', img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=300' },
                            { name: 'Mahi', weight: '3.20 kg', img: 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&q=80&w=300' },
                            { name: 'Wahoo', weight: '1.50 kg', img: 'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&q=80&w=300' }
                        ].map((fish, i) => (
                            <div key={i} className="min-w-[100px] flex flex-col gap-2">
                                <div className="h-28 w-28 rounded-[20px] overflow-hidden bg-white/5 border border-white/10">
                                    <img src={fish.img} className="h-full w-full object-cover opacity-80" />
                                </div>
                                <div className="px-1">
                                    <p className="text-[12px] font-black text-white leading-none mb-1">{fish.name}</p>
                                    <p className="text-[10px] font-bold text-white/40">{fish.weight}</p>
                                    <p className="text-[8px] font-bold text-primary-blue uppercase mt-1 flex items-center gap-1">
                                        <MapPin size={8} /> Location
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Carousel dots */}
                    <div className="flex justify-center gap-1.5 mt-4">
                        <div className="h-1 w-4 bg-white/40 rounded-full" />
                        <div className="h-1 w-1 bg-white/10 rounded-full" />
                        <div className="h-1 w-1 bg-white/10 rounded-full" />
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

