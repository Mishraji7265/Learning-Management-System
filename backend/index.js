const express = require('express');
const cors = require('cors');
require('dotenv').config();

const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "http://localhost:3000", methods: ["GET", "POST"] }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('join-course', (courseId) => {
    socket.join(courseId);
    console.log(`User joined course: ${courseId}`);
  });

  socket.on('send-message', (data) => {
    // Broadcast message to everyone in the course room
    io.to(data.courseId).emit('receive-message', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/ai', require('./src/routes/ai'));
app.use('/api/courses', require('./src/routes/courses'));
app.use('/api/enrollments', require('./src/routes/enrollments'));
app.use('/api/quizzes', require('./src/routes/quizzes'));
app.use('/api/analytics', require('./src/routes/analytics'));
app.use('/api/ai/tutor', require('./src/routes/tutor'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Enterprise LMS API Running' });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
