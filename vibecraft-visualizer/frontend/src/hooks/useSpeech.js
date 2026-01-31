import { useState, useEffect, useRef, useCallback } from 'react';

export const useSpeech = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [interimTranscript, setInterimTranscript] = useState('');
    const [error, setError] = useState(null);

    const recognitionRef = useRef(null);
    const timeoutRef = useRef(null);

    useEffect(() => {
        if (!('webkitSpeechRecognition' in window)) {
            setError('Web Speech API is not supported in this browser.');
            return;
        }

        const recognition = new window.webkitSpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setIsListening(true);
            setError(null);
        };

        recognition.onend = () => {
            setIsListening(false);
            // Auto-restart if we didn't explicitly stop
            if (recognitionRef.current && isListening) {
                try {
                    recognition.start();
                } catch (e) {
                    // Ignore
                }
            }
        };

        recognition.onError = (event) => {
            console.error('Speech recognition error', event.error);
            setError(event.error);
            if (event.error === 'not-allowed') {
                setIsListening(false);
                recognitionRef.current = null;
            }
        };

        recognition.onresult = (event) => {
            let finalInterim = '';

            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    setTranscript((prev) => prev + ' ' + event.results[i][0].transcript);
                } else {
                    finalInterim += event.results[i][0].transcript;
                }
            }
            setInterimTranscript(finalInterim);
        };

        recognitionRef.current = recognition;

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, [isListening]);

    const startListening = useCallback(() => {
        if (recognitionRef.current && !isListening) {
            try {
                recognitionRef.current.start();
                setError(null);
            } catch (e) {
                console.error('Error starting recognition:', e);
            }
        }
    }, [isListening]);

    const stopListening = useCallback(() => {
        if (recognitionRef.current && isListening) {
            if (recognitionRef.current) {
                // We set a flag or just stop it.
                // Since onEnd checks isListening, we should update state first but onEnd updates it too.
                // Actually onEnd is async. We should nullify ref or similar.
                // But the requirement says "Auto-restart on unexpected stops". 
                // If user calls stop, we should stop permanently.
                // So we need a "userStopped" ref.
                // Let's rely on setIsListening(false) here, but onEnd sets it too.
                // Correct logic:
                recognitionRef.current.stop();
                setIsListening(false); // This will prevent auto-restart in onEnd logic above if we fixed the logic
            }
        }
    }, [isListening]);

    // Fix auto-restart logic:
    // We need a ref to track if it should be running.
    const shouldListenRef = useRef(false);

    // Re-implement useEffect with better control
    useEffect(() => {
        if (!('webkitSpeechRecognition' in window)) return;

        const recognition = new window.webkitSpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            console.log('Voice recognition started. PASS');
            setIsListening(true);
        };

        recognition.onaudiostart = () => {
            console.log('Audio capturing started. PASS');
        };

        recognition.onsoundstart = () => {
            console.log('Sound detected. PASS');
        };

        recognition.onspeechstart = () => {
            console.log('Speech detected. PASS');
        };

        recognition.onend = () => {
            console.log('Voice recognition ended.');
            setIsListening(false);
            // Auto-restart
            if (shouldListenRef.current) {
                console.log('Attempting auto-restart...');
                try {
                    recognition.start();
                } catch (e) {
                    console.error('Auto-restart failed:', e);
                }
            }
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error event:', event);
            console.error('Error name:', event.error);
            console.error('Error message:', event.message); // Some browsers provide this

            if (event.error === 'not-allowed') {
                shouldListenRef.current = false;
                setIsListening(false);
                alert('Microphone access denied. Please allow access in browser settings.');
            }
            setError(event.error);
        };

        recognition.onresult = (event) => {
            console.log('Speech result event received', event.results.length);
            let chunk = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                const result = event.results[i];
                console.log(`Result ${i}: isFinal=${result.isFinal}, transcript="${result[0].transcript}"`);

                if (result.isFinal) {
                    setTranscript((prev) => {
                        const newTranscript = prev + ' ' + result[0].transcript;
                        return newTranscript;
                    });
                } else {
                    chunk += result[0].transcript;
                }
            }
            setInterimTranscript(chunk);
        };

        recognitionRef.current = recognition;
    }, []);

    const start = () => {
        shouldListenRef.current = true;
        recognitionRef.current?.start();
    };

    const stop = () => {
        shouldListenRef.current = false;
        recognitionRef.current?.stop();
    };

    return {
        transcript,
        interimTranscript,
        isListening,
        startListening: start,
        stopListening: stop,
        error
    };
};
