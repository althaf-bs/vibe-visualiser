import { useState, useEffect, useRef, useCallback } from 'react';

export const useSpeechDetection = () => {
    const [isListening, setIsListening] = useState(false);
    const [fullTranscript, setFullTranscript] = useState(''); // Running log
    const [currentSentence, setCurrentSentence] = useState(''); // Latest complete sentence for analysis

    const recognitionRef = useRef(null);
    const sentenceBufferRef = useRef('');
    const silenceTimerRef = useRef(null);

    useEffect(() => {
        if (!('webkitSpeechRecognition' in window)) {
            console.error('Web Speech API not supported');
            return;
        }

        const recognition = new window.webkitSpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => {
            setIsListening(false);
        };

        const processBuffer = () => {
            const buffer = sentenceBufferRef.current.trim();
            if (buffer.length > 0) {
                console.log('🗣️ Processed buffer:', buffer);
                setCurrentSentence(buffer);
                sentenceBufferRef.current = '';
                setFullTranscript(prev => prev.endsWith(' ') ? prev : prev + ' ');
            }
        };

        recognition.onresult = (event) => {
            let interim = '';

            // Clear existing silence timer
            if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

            for (let i = event.resultIndex; i < event.results.length; ++i) {
                const transcript = event.results[i][0].transcript;

                if (event.results[i].isFinal) {
                    sentenceBufferRef.current += transcript + ' ';
                    setFullTranscript(prev => prev + transcript + ' ');

                    // Trigger immediately if final
                    processBuffer();
                } else {
                    interim += transcript;
                }
            }

            // Set new silence timer (1.5s) to treat paused speech as a sentence
            if (interim.length > 0) {
                silenceTimerRef.current = setTimeout(() => {
                    // If we have interim results that haven't finalized, optional: treat as sentence? 
                    // Usually we wait for final. But let's at least process what we have in buffer.
                    if (sentenceBufferRef.current.length > 0) processBuffer();
                }, 1500);
            }
        };

        recognitionRef.current = recognition;
    }, []);

    const startListening = useCallback(() => {
        recognitionRef.current?.start();
    }, []);

    const stopListening = useCallback(() => {
        recognitionRef.current?.stop();
    }, []);

    return {
        isListening,
        startListening,
        stopListening,
        fullTranscript,
        currentSentence
    };
};
