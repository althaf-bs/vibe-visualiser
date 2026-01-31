const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');

// Import new services
const { analyze } = require('./services/visualizerService');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow any origin for debugging
    methods: ["GET", "POST"]
  }
});

// Test endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', version: '1.5-3d-restored' });
});

io.on('connection', (socket) => {
  console.log('✅ Client connected:', socket.id);

  // Handle new speech analysis request
  socket.on('analyzeSpeech', async (data) => {
    try {
      const { sentence } = data;
      if (!sentence) return;

      console.log(`📝 [${socket.id}] Analyzing sentence: "${sentence.substring(0, 30)}..."`);

      // Analyze and get 3D spawn commands
      const command = await analyze(sentence);
      console.log('DEBUG: Analysis complete. Assets:', command.data.assets.length);

      if (command.data.assets.length > 0) {
        console.log(`🚀 [${socket.id}] Spawning ${command.data.assets.length} assets`);

        // Emit visual command for 3D scene
        socket.emit('visualCommand', command);
      } else {
        console.log(`⚠️ [${socket.id}] No matching assets found. Speech was: "${sentence}"`);
      }

    } catch (error) {
      console.error('❌ Error processing speech:', error);
      socket.emit('error', { message: error.message });
    }
  });

  socket.on('disconnect', () => {
    console.log('❌ Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3002;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 VibeVisualizer 3D Brain running on port ${PORT}`);
  console.log(`📡 Socket.io allowing ALL origins (*).`);
});
