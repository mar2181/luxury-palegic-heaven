import { useState, useCallback, useRef } from 'react';
import { FISHING_KNOWLEDGE } from '../data/knowledge_base';

// Standalone speech utility
export const speakText = (text: string, onStart?: () => void, onEnd?: () => void) => {
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);

    // Find a good voice
    const voices = window.speechSynthesis.getVoices();
    const premiumVoice = voices.find(v => v.name.includes('Google') || v.name.includes('Premium')) || voices[0];
    if (premiumVoice) utterance.voice = premiumVoice;

    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    if (onStart) utterance.onstart = onStart;
    if (onEnd) utterance.onend = onEnd;

    window.speechSynthesis.speak(utterance);
};

export const useVoiceAssistant = (onIntent?: (intent: any) => void) => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [response, setResponse] = useState('');
    const [isSpeaking, setIsSpeaking] = useState(false);
    const recognitionRef = useRef<any>(null);

    const speak = useCallback((text: string) => {
        speakText(
            text,
            () => setIsSpeaking(true),
            () => setIsSpeaking(false)
        );
    }, []);

    const processIntent = useCallback((text: string) => {
        const lowerText = text.toLowerCase().trim();
        console.log('[Capt. Fin] Processing:', lowerText);

        if (!lowerText) return "I didn't quite catch that. Could you say it again?";

        if (lowerText.includes('hello') || lowerText.includes('hey')) {
            return "Hello Captain! I am Capt. Fin, your first mate. How can I help you today?";
        }

        // Navigation Intents
        if (lowerText.includes('go to') || lowerText.includes('show me') || lowerText.includes('open')) {
            if (lowerText.includes('dashboard')) return { type: 'nav', target: 'dashboard', response: "Heading to the dashboard now, Captain." };
            if (lowerText.includes('spots') || lowerText.includes('map')) return { type: 'nav', target: 'spots', response: "Scanning the map for hotspots, Captain." };
            if (lowerText.includes('logbook') || lowerText.includes('history')) return { type: 'nav', target: 'logbook', response: "Opening your catch history." };
            if (lowerText.includes('tackle') || lowerText.includes('gear')) return { type: 'nav', target: 'tackle', response: "Checking your inventory in the tackle box." };
            if (lowerText.includes('analytics') || lowerText.includes('stats')) return { type: 'nav', target: 'analytics', response: "Loading your performance analytics." };
            if (lowerText.includes('settings')) return { type: 'nav', target: 'settings', response: "Opening system settings." };
        }

        if (lowerText.includes('redfish') || lowerText.includes('red fish')) {
            const info = FISHING_KNOWLEDGE.species['Redfish'];
            return `For Redfish, try ${info.bestBaits[0]} in ${info.habitats[0]}. ${info.regulations}`;
        }

        if (lowerText.includes('snapper')) {
            const info = FISHING_KNOWLEDGE.species['Snapper'];
            return `Snapper are biting in ${info.habitats[0]}. ${info.strategies[0]}.`;
        }

        if (lowerText.includes('tip') || lowerText.includes('advice')) {
            const randomTip = FISHING_KNOWLEDGE.generalTips[Math.floor(Math.random() * FISHING_KNOWLEDGE.generalTips.length)];
            return `Here is a tip: ${randomTip}`;
        }

        if (lowerText.includes('log') || lowerText.includes('catch')) {
            return "I'm ready to log your catch. Just tell me the species and size.";
        }

        return "I heard you, but I'm not sure how to help with that yet. Ask me about a species like Redfish or for a fishing tip.";
    }, []);

    const startListening = useCallback(() => {
        if (isListening) return;

        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Speech recognition is not supported in this browser.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        recognitionRef.current = recognition;

        recognition.onstart = () => {
            console.log('[Capt. Fin] Recognition started');
            setIsListening(true);
            setTranscript('');
            setResponse('');
        };

        recognition.onresult = (event: any) => {
            let interim = '';
            let final = '';

            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    final += event.results[i][0].transcript;
                } else {
                    interim += event.results[i][0].transcript;
                }
            }

            const currentTranscript = final || interim;
            setTranscript(currentTranscript);

            if (final) {
                console.log('[Capt. Fin] Final result:', final);
                const intent = processIntent(final);
                const responseText = typeof intent === 'string' ? intent : intent.response;

                setResponse(responseText);
                speak(responseText);

                if (typeof intent !== 'string' && onIntent) {
                    onIntent(intent);
                }
            }
        };

        recognition.onerror = (event: any) => {
            console.error('[Capt. Fin] Recognition error:', event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            console.log('[Capt. Fin] Recognition ended');
            setIsListening(false);
        };

        try {
            recognition.start();
        } catch (err) {
            console.error('[Capt. Fin] Failed to start:', err);
            setIsListening(false);
        }
    }, [processIntent, speak, onIntent, isListening]);

    const stopListening = useCallback(() => {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }
    }, []);

    return {
        isListening,
        transcript,
        response,
        isSpeaking,
        startListening,
        stopListening,
        speak
    };
};
