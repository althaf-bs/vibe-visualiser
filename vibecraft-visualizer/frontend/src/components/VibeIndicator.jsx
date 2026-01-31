import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSocket } from '../hooks/useSocket';

const VIBE_COLORS = {
    active: 'var(--accent-cyan)',
    tech: 'var(--accent-cyan)',
    nature: 'var(--accent-pink)', // Nature usually green but using pink for contrast in this theme or custom
    abstract: 'var(--accent-purple)',
    default: 'rgba(255,255,255,0.5)'
};

const VibeIndicator = () => {
    const { socket } = useSocket();
    const [currentVibe, setCurrentVibe] = useState('active');

    useEffect(() => {
        if (!socket) return;

        socket.on('visualCommand', (command) => {
            if (command.data && command.data.environment && command.data.environment.vibe) {
                setCurrentVibe(command.data.environment.vibe);
            }
        });
    }, [socket]);

    return (
        <div style={{
            position: 'absolute',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 100,
            textAlign: 'center'
        }}>
            <motion.div
                className="glass-panel"
                style={{
                    padding: '8px 24px',
                    borderRadius: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}
                animate={{
                    borderColor: VIBE_COLORS[currentVibe] || VIBE_COLORS.default,
                    boxShadow: `0 0 20px ${VIBE_COLORS[currentVibe] || 'rgba(0,0,0,0)'}`
                }}
            >
                <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>CURRENT VIBE</span>
                <AnimatePresence mode="wait">
                    <motion.span
                        key={currentVibe}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.1rem',
                            color: VIBE_COLORS[currentVibe] || 'white',
                            textTransform: 'uppercase'
                        }}
                    >
                        {currentVibe}
                    </motion.span>
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default VibeIndicator;
