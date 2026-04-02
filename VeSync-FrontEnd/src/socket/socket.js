import { io } from 'socket.io-client';

const URL = 'http://localhost:7777'; 

const socket = io(URL, {
  autoConnect: false,   
  withCredentials: true, 
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  reconnectionAttempts: 5,
  transports: ['websocket', 'polling'],
});

export const connectSocket = (userId) => {
    if (userId) {
        socket.io.opts.query = { userId };
        socket.connect();
    }
};

export const disconnectSocket = () => {
    socket.disconnect();
};

socket.on('connect', () => {
  console.log('✅ VeSync Socket Connected:', socket.id);
});

socket.on('connect_error', (err) => {
  console.error('❌ Socket Connection Error:', err.message);
});

export default socket;