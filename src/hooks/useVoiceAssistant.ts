import { useState, useCallback } from 'react';
import { FISHING_KNOWLEDGE } from '../data/knowledge_base';

// Standalone speech utility
export const speakText = (text: string, onStart?: () => void, onEnd?: () => void) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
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

    const speak = useCallback((text: string) => {
        speakText(
            text,
            () => setIsSpeaking(true),
            () => setIsSpeaking(false)
        );
    }, []);

    const processIntent = useCallback((text: string) => {
        const lowerText = text.toLowerCase();

        if (lowerText.includes('hello') || lowerText.includes('hey')) {
            return "Hello Captain! I am Capt. Fin, your first mate. How can I help you today?";
        }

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
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) return;

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setIsListening(true);
            setTranscript('');
        };

        recognition.onresult = (event: any) => {
            const current = event.resultIndex;
            const result = event.results[current][0].transcript;
            setTranscript(result);

            const intent = processIntent(result);
            const responseText = typeof intent === 'string' ? intent : intent.response;

            setResponse(responseText);
            speak(responseText);

            if (typeof intent !== 'string' && onIntent) {
                onIntent(intent);
            }
        };

        recognition.onend = () => setIsListening(false);
        recognition.onerror = () => setIsListening(false);
        recognition.start();
    }, [processIntent, speak, onIntent]);

    return {
        isListening,
        transcript,
        response,
        isSpeaking,
        startListening,
        speak
    };
};
