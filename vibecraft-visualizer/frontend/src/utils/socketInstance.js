import io from 'socket.io-client';

// Avoid localhost DNS ambiguity
const SOCKET_URL = 'http://127.0.0.1:3002';

console.log('🔌 DEBUG: Initializing socket connection to:', SOCKET_URL);

// Create a single socket instance
export const socket = io(SOCKET_URL, {
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 1000,
    autoConnect: true,
    transports: ['websocket', 'polling'] // Force visible transports
});

socket.on('connect_error', (err) => {
    console.error('❌ Socket Connection Error:', err);
});
