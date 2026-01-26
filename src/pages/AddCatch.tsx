import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MapPin, Thermometer, Wind, X, Check, Search, ChevronRight } from 'lucide-react';
import { db } from '../lib/db';
import { fetchWeather, type WeatherData } from '../services/weather';
import { analyzeCatchPhoto } from '../services/fishAnalysisService';
import { speakText } from '../hooks/useVoiceAssistant';

interface AddCatchProps {
    onClose: () => void;
}

type Step = 'photo' | 'scanning' | 'details' | 'success';

export const AddCatch: React.FC<AddCatchProps> = ({ onClose }) => {
    const [step, setStep] = useState<Step>('photo');
    const [photos, setPhotos] = useState<string[]>([]);
    const [species, setSpecies] = useState('');
    const [size, setSize] = useState('');
    const [weight, setWeight] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);

    React.useEffect(() => {
        if (step === 'details') {
            const loadWeather = async () => {
                const data = await fetchWeather(30.2672, -97.7431); // Default to Lake Travis for now or use navigator.geolocation
                setCurrentWeather(data);
            };
            loadWeather();
        }
    }, [step]);

    const handleTakePhoto = async () => {
        // Capture photo
        const mockPhoto = '/assets/images/reef/red-fish-reef.webp';
        setPhotos([mockPhoto]);
        setStep('scanning');

        try {
            // Start AI Analysis
            const result = await analyzeCatchPhoto(mockPhoto);
            setSpecies(result.species);
            setSize(result.estimatedLength.toString());
            setWeight(result.estimatedWeight.toString());

            speakText(`Captain, I've identified a ${result.species} approximately ${Math.round(result.estimatedLength)} inches long.`);
            setStep('details');
        } catch (err) {
            console.error('Analysis failed', err);
            setStep('details'); // Fallback to manual
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            await db.catches.add({
                timestamp: Date.now(),
                species: species || 'Unknown Species',
                size: parseFloat(size) || 0,
                sizeUnit: 'in',
                weight: parseFloat(weight) || 0,
                weightUnit: 'lb',
                location: {
                    lat: 30.2672,
                    lng: -97.7431,
                    name: 'Lake Travis, TX',
                },
                weather: {
                    temp: currentWeather?.temp || 72,
                    conditions: currentWeather?.conditions || 'Partly Cloudy',
                    wind: `${currentWeather?.windSpeed || 8}mph`,
                    pressure: currentWeather?.pressure || 1012,
                },
                bait: 'Crankbait',
                technique: 'Casting',
                photos,
                notes: '',
            });
            setStep('success');
        } catch (error) {
            console.error('Failed to save catch:', error);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex flex-col bg-deep">
            {/* Header */}
            <header className="flex items-center justify-between px-6 py-4">
                <button onClick={onClose} className="text-slate-400 hover:text-white">
                    <X size={24} />
                </button>
                <h2 className="text-lg font-bold">Log New Catch</h2>
                <div className="w-6" /> {/* Spacer */}
            </header>

            <div className="flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                    {step === 'photo' && (
                        <motion.div
                            key="photo"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex h-full flex-col items-center justify-center gap-8 px-6 pb-20"
                        >
                            <div className="relative aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl bg-slate-800 shadow-2xl">
                                <div className="absolute inset-0 flex items-center justify-center border-2 border-dashed border-white/20">
                                    <div className="flex flex-col items-center gap-4 text-slate-500">
                                        <Camera size={64} strokeWidth={1} />
                                        <p className="text-sm">Camera view simulation</p>
                                    </div>
                                </div>
                                {/* Simulated Overlay */}
                                <div className="absolute inset-x-0 bottom-8 flex justify-center">
                                    <button
                                        onClick={handleTakePhoto}
                                        className="h-20 w-20 rounded-full border-4 border-white p-1"
                                    >
                                        <div className="h-full w-full rounded-full bg-white shadow-xl shadow-white/20" />
                                    </button>
                                </div>
                            </div>
                            <p className="text-center text-slate-400">Capture your catch to auto-identify the species and record conditions.</p>
                        </motion.div>
                    )}

                    {step === 'scanning' && (
                        <motion.div
                            key="scanning"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex h-full flex-col items-center justify-center p-6"
                        >
                            <div className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl bg-slate-900 border border-white/10">
                                <img src={photos[0]} className="h-full w-full object-cover opacity-50 contrast-125" />

                                {/* Bio-Scan UI Elements */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <motion.div
                                        className="w-[120%] h-1 bg-primary-gold/60 shadow-[0_0_20px_rgba(229,193,0,1)] z-10"
                                        animate={{ top: ['0%', '100%', '0%'] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                                        style={{ position: 'absolute' }}
                                    />
                                    <div className="flex flex-col items-center gap-4 text-primary-gold z-20">
                                        <div className="h-20 w-20 rounded-full border-2 border-primary-gold/30 border-t-primary-gold animate-spin flex items-center justify-center">
                                            <Search size={32} />
                                        </div>
                                        <div className="bg-black/80 backdrop-blur-md px-6 py-3 rounded-2xl border border-primary-gold/20">
                                            <p className="text-xs font-black uppercase tracking-[4px] animate-pulse">Analyzing Biometrics...</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Data HUD */}
                                <div className="absolute top-8 left-8 flex flex-col gap-2">
                                    <div className="flex items-center gap-2">
                                        <div className="h-2 w-2 bg-red-500 rounded-full animate-ping" />
                                        <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Live Vision Feed</span>
                                    </div>
                                    <div className="h-px w-24 bg-white/20" />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 'details' && (
                        <motion.div
                            key="details"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="flex h-full flex-col gap-6 overflow-y-auto px-6 pb-32"
                        >
                            <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-2xl">
                                <img src={photos[0]} alt="Catch" className="h-full w-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <button className="absolute right-3 top-3 rounded-full bg-black/40 p-2 backdrop-blur-md">
                                    <Camera size={16} />
                                </button>
                            </div>

                            <div className="flex flex-col gap-4">
                                <div className="glass-card flex flex-col gap-2">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Species</label>
                                    <div className="flex items-center gap-2">
                                        <Search size={18} className="text-primary-gold" />
                                        <input
                                            type="text"
                                            placeholder="Identify species..."
                                            value={species}
                                            onChange={(e) => setSpecies(e.target.value)}
                                            className="w-full bg-transparent font-semibold outline-none placeholder:text-slate-600"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="glass-card flex flex-col gap-2">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Length (in)</label>
                                        <input
                                            type="number"
                                            placeholder="0.0"
                                            value={size}
                                            onChange={(e) => setSize(e.target.value)}
                                            className="text-center bg-transparent text-xl font-bold outline-none"
                                        />
                                    </div>
                                    <div className="glass-card flex flex-col gap-2">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-center">Weight (lbs)</label>
                                        <input
                                            type="number"
                                            placeholder="0.0"
                                            value={weight}
                                            onChange={(e) => setWeight(e.target.value)}
                                            className="text-center bg-transparent text-xl font-bold outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="glass-card flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-gold/10 text-primary-gold">
                                            <MapPin size={20} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold">Lake Travis</p>
                                            <p className="text-[10px] text-slate-500">North Shore • 30.26°N, 97.74°W</p>
                                        </div>
                                    </div>
                                    <ChevronRight size={16} className="text-slate-600" />
                                </div>

                                <div className="glass-card grid grid-cols-2 divide-x divide-white/5">
                                    <div className="flex items-center justify-center gap-3 pr-4">
                                        <Thermometer size={18} className="text-primary-blue" />
                                        <span className="text-sm font-bold">{currentWeather ? `${Math.round(currentWeather.temp)}°F` : '--°F'}</span>
                                    </div>
                                    <div className="flex items-center justify-center gap-3 pl-4">
                                        <Wind size={18} className="text-primary-blue" />
                                        <span className="text-sm font-bold">{currentWeather ? `${Math.round(currentWeather.windSpeed)}mph` : '--mph'}</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="btn-primary mt-4 flex items-center justify-center gap-2"
                            >
                                {isSaving ? 'SAVING...' : (
                                    <>
                                        <Check size={20} />
                                        SAVE CATCH
                                    </>
                                )}
                            </button>
                        </motion.div>
                    )}

                    {step === 'success' && (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex h-full flex-col items-center justify-center gap-6 px-6 pb-20"
                        >
                            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary-gold shadow-[0_0_30px_rgba(229,193,0,0.4)]">
                                <Check size={48} className="text-black" />
                            </div>
                            <div className="text-center">
                                <h3 className="text-2xl font-bold">Catch Logged!</h3>
                                <p className="mt-2 text-slate-400">Your catch has been added to the logbook.</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="btn-primary mt-8 w-full max-w-xs"
                            >
                                BACK TO DASHBOARD
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};
