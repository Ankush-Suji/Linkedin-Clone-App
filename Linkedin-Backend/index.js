const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

// 1️⃣ Load environment variables FIRST
require('dotenv').config({ path: './config.env' });

// 2️⃣ Connect MongoDB (THIS LINE 👇)
require('./connection');

// 3️⃣ Create server
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    credentials: true
  }
});

// 4️⃣ Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// 5️⃣ Socket.io
io.on('connection', (socket) => {
  console.log('User Connected');

  socket.on('joinConversation', (conversationId) => {
    socket.join(conversationId);
  });

  socket.on('sendMessage', (convId, messageDetail) => {
    io.to(convId).emit('receiveMessage', messageDetail);
  });
});

// 6️⃣ Routes
app.use('/api/auth', require('./routes/user'));
app.use('/api/post', require('./routes/post'));
app.use('/api/notification', require('./routes/notification'));
app.use('/api/comment', require('./routes/comment'));
app.use('/api/conversation', require('./routes/conversations'));
app.use('/api/message', require('./routes/message'));

// 7️⃣ Start server
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log('Backend Server running on port', PORT);
});
