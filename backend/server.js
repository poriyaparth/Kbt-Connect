/**
 * server.js — Entry Point for KBT-Connect Backend
 *
 * This is the main file that:
 * 1. Loads environment variables from .env
 * 2. Connects to MongoDB
 * 3. Sets up Express with middleware (CORS, JSON parsing)
 * 4. Mounts all API route files
 * 5. Adds a centralized error handler
 * 6. Starts the server on the configured port
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

// Create Express app
const app = express();

// --- Middleware ---

// Enable CORS so the frontend (on a different port) can talk to the backend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded form data
app.use(express.urlencoded({ extended: false }));

// Serve uploaded files (resumes) as static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- API Routes ---

// Health check endpoint — use this to verify the server is running
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'KBT-Connect API is running',
    timestamp: new Date().toISOString(),
  });
});

// Auth routes (register, login, get current user)
app.use('/api/auth', require('./routes/authRoutes'));

// Student routes (profile, resume upload)
app.use('/api/students', require('./routes/studentRoutes'));

// Company routes (CRUD, search, filter, pagination)
app.use('/api/companies', require('./routes/companyRoutes'));

// Application routes (apply, view, update status)
app.use('/api/applications', require('./routes/applicationRoutes'));

// Admin routes (dashboard stats, manage students)
app.use('/api/admin', require('./routes/adminRoutes'));

// --- Error Handler ---
// This catches any errors thrown in route handlers and sends a clean JSON response
app.use(errorHandler);

// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 KBT-Connect server running on port ${PORT}`);
});
