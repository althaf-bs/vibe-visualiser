import React from 'react';
import { motion } from 'framer-motion';

const ContextIndicator = ({ context }) => {
    if (!context) return null;

    return (
        <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            key={context} // Re-animate on change
            className="context-pd"
            style={{
                position: 'absolute',
                top: '40px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 100,
                padding: '12px 30px',
                background: 'rgba(10, 10, 15, 0.6)',
                backdropFilter: 'blur(12px)',
                border: '1px solid var(--accent-cyan)',
                borderRadius: '50px',
                boxShadow: '0 0 20px rgba(0, 217, 255, 0.2)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}
        >
            <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.7rem',
                color: 'var(--accent-cyan)',
                letterSpacing: '2px',
                marginBottom: '4px'
            }}>
                DETECTED CONTEXT
            </span>
            <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.2rem',
                color: 'white',
                textTransform: 'uppercase',
                fontWeight: 'bold',
                letterSpacing: '1px'
            }}>
                {context}
            </span>
        </motion.div>
    );
};

export default ContextIndicator;
