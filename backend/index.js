require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./src/config/database');
const { errorHandler, notFound } = require('./src/middleware/errorHandler');

// Import routes
const authRoutes = require('./src/router/authRoutes');
const userRoutes = require('./src/router/userRoutes');
const postRoutes = require('./src/router/postRoutes');
const commentRoutes = require('./src/router/commentRoutes');
const notificationRoutes = require('./src/router/notificationRoutes');
const chatRoutes = require('./src/router/chatRoutes');

// Initialize Express app
const app = express();
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true
  }
});

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Socket.IO connection handling
const userSockets = new Map(); // Map userId to socketId

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // User joins with their userId
  socket.on('join', (userId) => {
    userSockets.set(userId, socket.id);
    socket.userId = userId;
    console.log(`User ${userId} joined with socket ${socket.id}`);
  });

  // Handle new message
  socket.on('sendMessage', (data) => {
    const { recipientId, message } = data;
    const recipientSocketId = userSockets.get(recipientId);

    if (recipientSocketId) {
      io.to(recipientSocketId).emit('newMessage', message);
    }
  });

  // Handle new notification
  socket.on('sendNotification', (data) => {
    const { recipientId, notification } = data;
    const recipientSocketId = userSockets.get(recipientId);

    if (recipientSocketId) {
      io.to(recipientSocketId).emit('newNotification', notification);
    }
  });

  // Handle typing indicator
  socket.on('typing', (data) => {
    const { recipientId, isTyping } = data;
    const recipientSocketId = userSockets.get(recipientId);

    if (recipientSocketId) {
      io.to(recipientSocketId).emit('userTyping', { 
        userId: socket.userId, 
        isTyping 
      });
    }
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    if (socket.userId) {
      userSockets.delete(socket.userId);
      console.log(`User ${socket.userId} disconnected`);
    }
  });
});

// Make io accessible in routes
app.set('io', io);
app.set('userSockets', userSockets);

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Social Network API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api', commentRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/chat', chatRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = { app, io };
