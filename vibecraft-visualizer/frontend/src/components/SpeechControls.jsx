import React from 'react';
import { motion } from 'framer-motion';

const SpeechControls = ({ isListening, onStart, onStop, isConnected }) => {
    return (
        <div className="speech-controls" style={{
            position: 'absolute',
            bottom: '40px',
            left: '40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '15px'
        }}>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={isListening ? onStop : onStart}
                className="glass-panel"
                style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    border: `2px solid ${isListening ? 'var(--accent-pink)' : 'var(--accent-cyan)'}`,
                    background: 'rgba(0,0,0,0.4)',
                    color: 'white',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: '1.5rem',
                    boxShadow: isListening
                        ? '0 0 30px var(--accent-pink)'
                        : '0 0 20px rgba(0, 217, 255, 0.2)',
                    transition: 'all 0.3s ease'
                }}
            >
                {isListening ? '⏹' : '🎤'}
            </motion.button>

            <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.8rem',
                letterSpacing: '2px',
                color: isListening ? 'var(--accent-pink)' : 'var(--accent-cyan)',
                textShadow: '0 0 10px rgba(0,0,0,0.5)'
            }}>
                {isListening ? 'LISTENING' : 'STANDBY'}
            </div>

            <div style={{
                fontSize: '0.7rem',
                color: isConnected ? '#00ff88' : '#ff0055',
                display: 'flex',
                alignItems: 'center',
                gap: '5px'
            }}>
                <div style={{
                    width: '6px', height: '6px', borderRadius: '50%',
                    background: 'currentColor'
                }} />
                {isConnected ? 'SYSTEM ONLINE' : 'DISCONNECTED'}
            </div>
        </div>
    );
};

export default SpeechControls;
