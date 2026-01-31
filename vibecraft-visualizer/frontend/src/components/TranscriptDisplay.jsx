import React, { useEffect, useRef } from 'react';

const TranscriptDisplay = ({ transcript }) => {
    const bottomRef = useRef(null);

    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [transcript]);

    return (
        <div className="transcript-display glass-panel" style={{
            position: 'absolute',
            top: '40px',
            right: '40px',
            width: '350px',
            maxHeight: '400px',
            overflowY: 'auto',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
        }}>
            <h4 style={{
                margin: '0 0 10px 0',
                fontFamily: 'var(--font-display)',
                color: 'var(--accent-cyan)',
                borderBottom: '1px solid var(--glass-border)',
                paddingBottom: '5px'
            }}>
                TRANSCRIPT
            </h4>

            <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '1rem',
                lineHeight: '1.5',
                color: 'rgba(255,255,255,0.8)'
            }}>
                {transcript || <span style={{ opacity: 0.5, fontStyle: 'italic' }}>Listening for speech...</span>}
                <div ref={bottomRef} />
            </div>
        </div>
    );
};

export default TranscriptDisplay;
