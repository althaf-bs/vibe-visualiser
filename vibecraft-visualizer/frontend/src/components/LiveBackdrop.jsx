import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LiveBackdrop = ({ currentImageUrl, isLoading }) => {
    return (
        <div className="live-backdrop" style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 1,
            overflow: 'hidden',
            background: '#0a0a0f'
        }}>
            <AnimatePresence mode="wait">
                {currentImageUrl && (
                    <motion.div
                        key={currentImageUrl}
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: 'easeInOut' }}
                        style={{
                            position: 'absolute',
                            width: '100%',
                            height: '100%',
                            backgroundImage: `url(${currentImageUrl})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                    >
                        {/* Optional overlay to ensure text readability */}
                        <div style={{
                            position: 'absolute',
                            top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.3)'
                        }} />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Loading / Generating State Indicator - Subtle */}
            {isLoading && (
                <div style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    zIndex: 10,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}>
                    <div className="loader-spinner" style={{
                        width: '20px', height: '20px',
                        border: '2px solid rgba(255,255,255,0.1)',
                        borderTop: '2px solid var(--accent-cyan)',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                    }} />
                    <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>GENERATING VISUAL...</span>
                </div>
            )}
        </div>
    );
};

export default LiveBackdrop;
