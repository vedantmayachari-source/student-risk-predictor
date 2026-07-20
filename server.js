import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.js';
import Student from './models/studentModel.js';
import { mockStudents } from './data/mockStudents.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/vedvision';

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Vite client port
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(express.json());

// Logger Middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Database Connection & Auto-Seeding
mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('MongoDB Connected Successfully to:', MONGODB_URI);
    
    // Auto-seed if database is empty
    try {
      const count = await Student.countDocuments();
      if (count === 0) {
        console.log('Student collection is empty. Seeding mock student profiles...');
        await Student.insertMany(mockStudents);
        console.log('Successfully seeded database with 5 detailed student records!');
      } else {
        console.log(`Database already has ${count} student records. Seeding skipped.`);
      }
    } catch (err) {
      console.error('Error seeding database:', err);
    }
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    console.log('Please ensure MongoDB is running and MongoDB Compass is connected.');
  });

// Routes
app.use('/api', apiRoutes);

// Base Endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to VEDVISION Academic Intelligence API Server' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Vite Client: http://localhost:5173`);
});
