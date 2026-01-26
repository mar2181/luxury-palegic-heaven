import React from 'react';
import { motion } from 'framer-motion';
import { Anchor, ChevronRight, Sun, Compass } from 'lucide-react';

interface WelcomeProps {
    onEnter: () => void;
}

export const Welcome: React.FC<WelcomeProps> = ({ onEnter }) => {
    return (
        <div className="relative min-h-screen w-full overflow-x-hidden flex flex-col items-center bg-[#010413] pb-32">
            {/* Cinematic Background */}
            <div className="absolute inset-0 z-0 h-full w-full pointer-events-none">
                <img
                    src="file:///C:/Users/mario/.gemini/antigravity/brain/548c8b3a-3068-466a-a53d-d0c569c195fe/oceanic_underwater_luxury_bg_v2_1769426648660.png"
                    className="h-full w-full object-cover scale-105 opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#010413]/40 to-[#010413]" />
            </div>

            {/* Header: Branding */}
            <header className="relative z-10 flex flex-col items-center pt-12 mb-12">
                <div className="flex flex-col items-center gap-2">
                    <div className="h-12 w-12 glass-dark rounded-full flex items-center justify-center border-primary-gold/20 shadow-[0_0_20px_rgba(229,193,0,0.4)]">
                        <Anchor size={24} className="text-primary-gold" />
                    </div>
                    <h1 className="text-3xl font-black tracking-[0.2em] text-primary-gold uppercase drop-shadow-2xl">
                        Pelagic Heaven
                    </h1>
                </div>
            </header>

            {/* Mockup Preview Content */}
            <div className="relative z-10 w-full max-w-lg px-6 flex flex-col gap-10">
                {/* Gauge Section */}
                <div className="flex flex-col items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative flex items-center justify-center h-[280px] w-[280px]"
                    >
                        <div className="absolute h-full w-full rounded-full border-[10px] border-white/5" />
                        <div className="absolute h-full w-full rounded-full border-[12px] border-primary-gold/20 neon-gold" />

                        <svg className="absolute h-full w-full rotate-[-90deg]">
                            <motion.circle
                                cx="140" cy="140" r="130" fill="none"
                                stroke="var(--color-primary-gold)" strokeWidth="10"
                                strokeDasharray="816"
                                initial={{ strokeDashoffset: 816 }}
                                animate={{ strokeDashoffset: 816 - (816 * 0.82) }}
                                transition={{ duration: 2, ease: "easeOut" }}
                                strokeLinecap="round"
                                className="drop-shadow-[0_0_15px_rgba(229,193,0,0.8)]"
                            />
                        </svg>

                        <div className="flex flex-col items-center text-center">
                            <span className="text-[10px] font-bold text-white/50 uppercase tracking-[4px] mb-2">Fishing Forecast</span>
                            <span className="text-7xl font-black text-white tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">8.2</span>
                        </div>

                        {/* Wavy Water Animation */}
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[140px] h-10 overflow-hidden opacity-40">
                            <motion.div
                                animate={{ x: [-20, 0, -20] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                className="flex gap-0"
                            >
                                <svg width="180" height="40" viewBox="0 0 200 40" className="text-primary-blue fill-current">
                                    <path d="M0 20 Q50 0, 100 20 T200 20 V40 H0 Z" />
                                </svg>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Info Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card !p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-[9px] font-black text-white uppercase tracking-[3px]">Solunar Forecast</h3>
                            <Sun size={12} className="text-primary-gold" />
                        </div>
                        <div className="relative h-20 mb-4 opacity-80">
                            <svg viewBox="0 0 100 50" className="w-full h-full text-white/10">
                                <path d="M10,40 Q50,0 90,40" fill="none" stroke="currentColor" strokeWidth="4" />
                                <circle cx="50" cy="15" r="4" className="text-primary-gold fill-current neon-gold" />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center pt-8">
                                <span className="text-lg font-black text-white tracking-tight">1:10 AM</span>
                            </div>
                        </div>
                        <div className="flex justify-between items-end">
                            <div className="flex flex-col gap-0.5">
                                <span className="text-primary-gold text-[7px] font-black uppercase tracking-widest text-center">Major</span>
                                <div className="h-0.5 w-10 bg-primary-gold rounded-full" />
                                <span className="text-[9px] font-bold text-white/40 text-center">2:00 AM</span>
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <span className="text-primary-blue text-[7px] font-black uppercase tracking-widest text-center">Minor</span>
                                <div className="h-0.5 w-10 bg-primary-blue/30 rounded-full" />
                                <span className="text-[9px] font-bold text-white/40 text-center">7:00 PM</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card !p-5 flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-[9px] font-black text-white uppercase tracking-[3px]">Recent Catches</h3>
                            <Compass size={12} className="text-primary-blue" />
                        </div>
                        <div className="flex gap-3 overflow-hidden">
                            {[
                                { name: 'Tuna', weight: '3.5 kg', img: 'file:///C:/Users/mario/.gemini/antigravity/brain/548c8b3a-3068-466a-a53d-d0c569c195fe/species_tuna_high_fidelity_1769427239527.png' },
                                { name: 'Mahi', weight: '3.2 kg', img: 'file:///C:/Users/mario/.gemini/antigravity/brain/548c8b3a-3068-466a-a53d-d0c569c195fe/species_mahi_high_fidelity_1769427251335.png' },
                                { name: 'Wahoo', weight: '1.5 kg', img: 'file:///C:/Users/mario/.gemini/antigravity/brain/548c8b3a-3068-466a-a53d-d0c569c195fe/species_wahoo_high_fidelity_1769427264244.png' }
                            ].map((fish, i) => (
                                <div key={i} className="flex flex-col gap-1.5 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                                    <div className="h-16 w-16 rounded-xl overflow-hidden border border-white/10 shadow-lg">
                                        <img src={fish.img} className="h-full w-full object-cover" alt={fish.name} />
                                    </div>
                                    <p className="text-[9px] font-black text-white leading-none text-center">{fish.name}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-auto pt-3 border-t border-white/5 flex justify-center gap-1">
                            <div className="h-0.5 w-3 bg-white/40 rounded-full" />
                            <div className="h-0.5 w-0.5 bg-white/10 rounded-full" />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* CTA EXPERIENCE */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="fixed bottom-12 z-20 w-full max-w-xs px-6"
            >
                <button
                    onClick={onEnter}
                    className="w-full btn-accent flex items-center justify-between pl-8 pr-4 py-4 rounded-2xl shadow-[0_0_50px_rgba(229,193,0,0.3)] group hover:scale-[1.02] active:scale-95 transition-all"
                >
                    <span className="font-black text-sm uppercase tracking-[0.2em]">Enter Heaven</span>
                    <div className="h-10 w-10 bg-black/10 rounded-xl flex items-center justify-center group-hover:bg-black/20 transition-all">
                        <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                </button>
            </motion.div>
        </div>
    );
};
