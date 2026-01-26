import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Volume2, X, MessageSquare, Waves } from 'lucide-react';
import { useVoiceAssistant } from '../hooks/useVoiceAssistant';

interface VoiceAssistantProps {
    onIntent?: (intent: any) => void;
}

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ onIntent }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { isListening, transcript, response, isSpeaking, startListening } = useVoiceAssistant(onIntent);

    // Auto-scroll to bottom of transcripts
    React.useEffect(() => {
        const anchor = document.getElementById('voice-anchor');
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth' });
    }, [transcript, response]);

    return (
        <div className="fixed bottom-24 right-6 z-[2000]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="glass-dark mb-4 w-72 rounded-3xl p-5 border-white/10 shadow-2xl backdrop-blur-2xl"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-primary-gold animate-pulse" />
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Capt. Fin</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white">
                                <X size={16} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-4">
                            {/* Visualizer / Status */}
                            <div className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl border border-white/5 overflow-hidden relative">
                                {isListening ? (
                                    <div className="flex gap-1 items-end h-8">
                                        {[1, 2, 3, 4, 5].map((i) => (
                                            <motion.div
                                                key={i}
                                                className="w-1 bg-primary-gold rounded-full"
                                                animate={{ height: [8, 32, 12, 28, 8] }}
                                                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
                                            />
                                        ))}
                                    </div>
                                ) : isSpeaking ? (
                                    <Volume2 size={32} className="text-primary-blue animate-pulse" />
                                ) : (
                                    <Waves size={32} className="text-slate-700" />
                                )}

                                <span className="text-[9px] font-bold text-slate-500 mt-4 uppercase tracking-tighter">
                                    {isListening ? 'Listening...' : isSpeaking ? 'Capt. Fin is speaking' : 'Tap mic to talk'}
                                </span>
                            </div>

                            {/* Transcript Display */}
                            <div className="space-y-4 max-h-48 overflow-y-auto no-scrollbar scroll-smooth pr-1">
                                {transcript && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex gap-2"
                                    >
                                        <MessageSquare size={12} className="text-slate-600 mt-1 shrink-0" />
                                        <p className="text-xs text-slate-400 italic font-medium leading-relaxed">"{transcript}"</p>
                                    </motion.div>
                                )}
                                {response && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-primary-gold/10 p-3.5 rounded-2xl border border-primary-gold/20 shadow-lg shadow-primary-gold/5"
                                    >
                                        <p className="text-[13px] text-white leading-relaxed font-semibold">
                                            {response}
                                        </p>
                                    </motion.div>
                                )}
                                <div id="voice-anchor" />
                            </div>

                            {/* Controls */}
                            <button
                                onClick={startListening}
                                disabled={isListening}
                                className={`w-full py-4 rounded-2xl flex items-center justify-center gap-2 font-bold transition-all ${isListening
                                    ? 'bg-slate-800 text-slate-400'
                                    : 'bg-primary-gold text-black hover:shadow-[0_0_15px_rgba(229,193,0,0.4)]'
                                    }`}
                            >
                                <Mic size={20} fill={isListening ? 'none' : 'currentColor'} />
                                <span>{isListening ? 'I am listening...' : 'Push to Talk'}</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            {!isOpen && (
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    className="h-14 w-14 rounded-full bg-gradient-to-tr from-primary-blue to-[#00d2ff] flex items-center justify-center shadow-2xl border-2 border-white/20 relative"
                >
                    <div className="absolute inset-0 rounded-full bg-primary-blue animate-ping opacity-20" />
                    <Mic className="text-white" size={24} />
                    {isSpeaking && (
                        <div className="absolute -top-1 -right-1 h-4 w-4 bg-primary-gold rounded-full flex items-center justify-center animate-bounce">
                            <Volume2 size={10} className="text-black" />
                        </div>
                    )}
                </motion.button>
            )}
        </div>
    );
};
