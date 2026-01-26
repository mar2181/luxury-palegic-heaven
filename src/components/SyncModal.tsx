import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Download,
    Upload,
    X,
    FileJson,
    FileSpreadsheet,
    Map as MapIcon,
    FileText,
    CheckCircle2,
    AlertCircle,
    Loader2
} from 'lucide-react';
import { exportSpots, importSpots } from '../services/spotService';

interface SyncModalProps {
    onClose: () => void;
}

export const SyncModal: React.FC<SyncModalProps> = ({ onClose }) => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleExport = async (format: 'json' | 'csv' | 'gpx') => {
        setIsProcessing(true);
        try {
            const { blob, filename } = await exportSpots(format);
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            a.click();
            window.URL.revokeObjectURL(url);
            setStatus({ type: 'success', message: `${format.toUpperCase()} export complete!` });
        } catch (err) {
            setStatus({ type: 'error', message: 'Export failed' });
        } finally {
            setIsProcessing(false);
        }
    };

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsProcessing(true);
        try {
            const result = await importSpots(file);
            setStatus({ type: 'success', message: `Imported ${result.count} new items!` });
        } catch (err) {
            setStatus({ type: 'error', message: 'Import failed. Check file format.' });
        } finally {
            setIsProcessing(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const formats = [
        { id: 'json', name: 'JSON Backup', icon: FileJson, color: 'text-primary-blue', desc: 'Full application data' },
        { id: 'gpx', name: 'GPX Plotter', icon: MapIcon, color: 'text-primary-gold', desc: 'Compatible with Garmin/Simrad' },
        { id: 'csv', name: 'CSV Sheets', icon: FileSpreadsheet, color: 'text-green-500', desc: 'Open in Excel or Sheets' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[3000] flex items-center justify-center bg-black/80 backdrop-blur-md p-6"
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="glass-dark w-full max-w-md overflow-hidden rounded-[32px] border border-white/10 shadow-2xl relative"
            >
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                    <div>
                        <h2 className="text-xl font-black text-white tracking-tight">Sync & Share</h2>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">Manage Your Spots</p>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-white/5 text-slate-500 hover:text-white transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 space-y-8">
                    {/* Status Alert */}
                    <AnimatePresence>
                        {status && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className={`flex items-center gap-3 p-4 rounded-2xl border ${status.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-red-500/10 border-red-500/20 text-red-500'
                                    }`}
                            >
                                {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                                <span className="text-sm font-bold">{status.message}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Import Section */}
                    <section>
                        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 ml-1">Import Data</h3>
                        <div
                            onClick={() => !isProcessing && fileInputRef.current?.click()}
                            className="group cursor-pointer border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 hover:border-primary-gold/40 hover:bg-white/[0.02] transition-all"
                        >
                            <div className="p-4 bg-white/5 rounded-2xl group-hover:scale-110 transition-transform">
                                {isProcessing ? <Loader2 size={32} className="text-primary-gold animate-spin" /> : <Upload size={32} className="text-slate-500 group-hover:text-primary-gold" />}
                            </div>
                            <div className="text-center">
                                <p className="text-sm font-bold text-white">Upload Map File</p>
                                <p className="text-[10px] text-slate-500 mt-1">Accepts GPX, JSON, or CSV</p>
                            </div>
                            <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" accept=".gpx,.json,.csv" />
                        </div>
                    </section>

                    {/* Export Section */}
                    <section>
                        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4 ml-1">Download Spots</h3>
                        <div className="space-y-3">
                            {formats.map((f) => (
                                <button
                                    key={f.id}
                                    onClick={() => handleExport(f.id as any)}
                                    disabled={isProcessing}
                                    className="w-full glass group flex items-center justify-between p-4 rounded-2xl border-white/5 hover:bg-white/5 transition-all text-left"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2.5 rounded-xl bg-white/5 ${f.color}`}>
                                            <f.icon size={20} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white group-hover:text-gold transition-colors">{f.name}</p>
                                            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">{f.desc}</p>
                                        </div>
                                    </div>
                                    <Download size={16} className="text-slate-700 group-hover:text-white transition-colors" />
                                </button>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Footer Tip */}
                <div className="p-6 bg-white/[0.01] border-t border-white/5">
                    <div className="flex gap-3 items-center text-slate-600">
                        <FileText size={14} />
                        <p className="text-[9px] font-bold leading-relaxed">
                            GPX files can be loaded directly onto physical Garmin, Simrad, or Lowrance chartplotters via SD Card.
                        </p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};
