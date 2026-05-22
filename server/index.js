require('dotenv').config();
const db = require('./config/db');

async function initDb() {
  if (process.env.USE_MOCK_DB === 'true') {
    await require('./data/mockStore').initPasswords();
    console.log('📦 Mock data mode — demo: emma@student.com / Password123!');
    return;
  }
  const ok = await db.testConnection();
  if (!ok) {
    process.env.USE_MOCK_DB = 'true';
    await require('./data/mockStore').initPasswords();
    console.log('⚠️  PostgreSQL unavailable — running in MOCK DATA mode');
    console.log('   Demo login: emma@student.com / Password123!');
  }
}

const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');
const progressRoutes = require('./routes/progress');
const aiRoutes = require('./routes/ai');
const quizRoutes = require('./routes/quizzes');
const certRoutes = require('./routes/certificates');
const leaderboardRoutes = require('./routes/leaderboard');
const notificationRoutes = require('./routes/notifications');
const chatRoutes = require('./routes/chat');
const notesRoutes = require('./routes/notes');
const userRoutes = require('./routes/users');
const categoryRoutes = require('./routes/categories');
const searchRoutes = require('./routes/search');
const adminRoutes = require('./routes/admin');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173', methods: ['GET', 'POST'] },
});

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ status: 'ok', mode: process.env.USE_MOCK_DB === 'true' ? 'mock' : 'postgres', timestamp: new Date().toISOString() });
  } catch {
    res.status(503).json({ status: 'database unavailable' });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/certificates', certRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/admin', adminRoutes);

const onlineUsers = new Map();

io.on('connection', (socket) => {
  socket.on('join_room', (roomId) => {
    socket.join(`room:${roomId}`);
  });

  socket.on('send_message', async (data) => {
    const { roomId, userId, content, full_name, avatar_url } = data;
    io.to(`room:${roomId}`).emit('new_message', {
      room_id: roomId,
      user_id: userId,
      content,
      full_name,
      avatar_url,
      created_at: new Date().toISOString(),
    });
  });

  socket.on('user_online', (userId) => {
    onlineUsers.set(userId, socket.id);
    io.emit('online_count', onlineUsers.size);
  });

  socket.on('disconnect', () => {
    for (const [userId, sid] of onlineUsers.entries()) {
      if (sid === socket.id) onlineUsers.delete(userId);
    }
    io.emit('online_count', onlineUsers.size);
  });
});

const PORT = process.env.PORT || 5000;
initDb().then(() => {
  server.listen(PORT, () => {
    const mode = process.env.USE_MOCK_DB === 'true' ? ' (mock data)' : '';
    console.log(`🚀 NexusLearn API running on http://localhost:${PORT}${mode}`);
  });
});
