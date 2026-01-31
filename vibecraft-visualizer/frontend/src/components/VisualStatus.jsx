import React, { useState, useEffect } from 'react';
import { socket } from '../utils/socketInstance';

const VisualStatus = () => {
    const [lastEvent, setLastEvent] = useState(null);

    useEffect(() => {
        const handleCommand = (command) => {
            if (command.action === 'SPAWN') {
                const type = command.data.assets[0]?.type || 'unknown';
                setLastEvent({
                    time: new Date().toLocaleTimeString(),
                    type: type,
                    count: command.data.assets.length
                });
            }
        };

        socket.on('visualCommand', handleCommand);
        return () => socket.off('visualCommand', handleCommand);
    }, []);

    if (!lastEvent) return null;

    return (
        <div style={{
            position: 'absolute',
            top: '80px', // Below the vibe indicator
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(0, 255, 255, 0.1)',
            border: '1px solid rgba(0, 255, 255, 0.3)',
            padding: '4px 12px',
            borderRadius: '12px',
            fontSize: '10px',
            color: '#00d9ff',
            pointerEvents: 'none',
            zIndex: 999
        }}>
            LAST VISUAL: {lastEvent.type.toUpperCase()} ({lastEvent.time})
        </div>
    );
};

export default VisualStatus;
