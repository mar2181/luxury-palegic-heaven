import { useState, useCallback } from 'react';
import { FISHING_KNOWLEDGE } from '../data/knowledge_base';

export const useVoiceAssistant = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [response, setResponse] = useState('');
    const [isSpeaking, setIsSpeaking] = useState(false);

    // Initialize Synthesis
    const speak = useCallback((text: string) => {
        if (!window.speechSynthesis) return;

        // Cancel any existing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);

        window.speechSynthesis.speak(utterance);
    }, []);

    // Simple Intent Parser (Mock AI Brain for now)
    const processIntent = useCallback((text: string) => {
        const lowerText = text.toLowerCase();

        if (lowerText.includes('hello') || lowerText.includes('hey')) {
            return "Hello Captain! I am Pelagic, your first mate. How can I help you today?";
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

    // Speech Recognition
    const startListening = useCallback(() => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Your browser does not support speech recognition.");
            return;
        }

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

            const aiResponse = processIntent(result);
            setResponse(aiResponse);
            speak(aiResponse);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.onerror = (event: any) => {
            console.error(event.error);
            setIsListening(false);
        };

        recognition.start();
    }, [processIntent, speak]);

    return {
        isListening,
        transcript,
        response,
        isSpeaking,
        startListening,
        speak
    };
};
