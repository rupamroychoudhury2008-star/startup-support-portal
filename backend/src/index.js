import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import aiRoutes from './routes/ai.js';
import ticketsRoutes from './routes/tickets.js';

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: process.env.FRONTEND_URL || '*' }
});

app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json());

// Routes
app.use('/api/ai', aiRoutes);
app.use('/api/tickets', ticketsRoutes);

// Simple health
app.get('/health', (req, res) => res.json({ ok: true, server: 'startup-portal-backend' }));

// Socket.IO for realtime chat/presence
io.on('connection', (socket) => {
  console.log('Socket connected', socket.id);

  socket.on('join_room', (room) => {
    socket.join(room);
    io.to(room).emit('presence', { id: socket.id, event: 'joined', room });
  });

  socket.on('support_message', (payload) => {
    // payload: { room, from, text, meta? }
    if (payload?.room) io.to(payload.room).emit('support_message', payload);
  });

  socket.on('leave_room', (room) => {
    socket.leave(room);
    io.to(room).emit('presence', { id: socket.id, event: 'left', room });
  });

  socket.on('disconnect', () => console.log('Socket disconnected', socket.id));
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Backend listening on ${PORT}`));
