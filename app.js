// app.js
require('dotenv').config();    // Load environment variables from .env
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('passport');
const morgan = require('morgan');
const path = require('path');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true })); // Parse form data
app.use(express.json());                         // Parse JSON
app.use(morgan('dev'));                          // Log requests

// Session setup
app.use(session({
  secret: process.env.SESSION_SECRET || 'secretkey',
  resave: false,
  saveUninitialized: false
}));

// Passport setup
app.use(passport.initialize());
app.use(passport.session());
require('./config/passport')(passport); // Passport strategy config

// EJS setup (optional UI)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

// Routes
app.get('/', (req, res) => res.send('Welcome to Todo App'));
app.use('/auth', require('./routes/auth'));   // Authentication routes
app.use('/tasks', require('./routes/tasks')); // Task routes

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

// Server
const PORT = process.env.PORT || 5700;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
