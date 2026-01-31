import React, { useState, useEffect } from 'react';
import { useSpeechDetection } from './hooks/useSpeechDetection';
import { socket } from './utils/socketInstance';
import SpeechVisualizer from './components/SpeechVisualizer';
import VibeIndicator from './components/VibeIndicator';
import TranscriptDisplay from './components/TranscriptDisplay';
import SpeechControls from './components/SpeechControls';
import './styles/App.css';

function App() {
    const { isListening, startListening, stopListening, fullTranscript, currentSentence } = useSpeechDetection();
    const [isConnected, setIsConnected] = useState(socket.connected);

    // Connection handling
    useEffect(() => {
        function onConnect() { setIsConnected(true); }
        function onDisconnect() { setIsConnected(false); }

        socket.on('connect', onConnect);
        socket.on('disconnect', onDisconnect);

        return () => {
            socket.off('connect', onConnect);
            socket.off('disconnect', onDisconnect);
        };
    }, []);

    // Send speech for analysis when a sentence finishes
    useEffect(() => {
        if (currentSentence && isConnected) {
            console.log('📝 Sending sentence for analysis:', currentSentence);
            socket.emit('analyzeSpeech', { sentence: currentSentence });
        }
    }, [currentSentence, isConnected]);

    return (
        <div className="app">
            {/* 3D Background */}
            <div className="visualizer-container">
                <SpeechVisualizer />
            </div>

            <div className="ui-overlay">
                <VibeIndicator />
                <TranscriptDisplay transcript={fullTranscript} />

                <SpeechControls
                    isListening={isListening}
                    onStart={startListening}
                    onStop={stopListening}
                    isConnected={isConnected}
                />
            </div>
        </div>
    );
}

export default App;
