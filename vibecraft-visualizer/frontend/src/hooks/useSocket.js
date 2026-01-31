import { useState, useEffect } from 'react';
import { socket } from '../utils/socketInstance';

export const useSocket = () => {
    const [isConnected, setIsConnected] = useState(socket.connected);

    useEffect(() => {
        const onConnect = () => setIsConnected(true);
        const onDisconnect = () => setIsConnected(false);

        socket.on('connect', onConnect);
        socket.on('disconnect', onDisconnect);

        // Update initial state in case it changed before effect
        setIsConnected(socket.connected);

        return () => {
            socket.off('connect', onConnect);
            socket.off('disconnect', onDisconnect);
        };
    }, []);

    const sendSpeech = (text) => {
        if (socket.connected) {
            socket.emit('speechChunk', { text, timestamp: Date.now() });
        }
    };

    return {
        socket,
        isConnected,
        sendSpeech
    };
};
