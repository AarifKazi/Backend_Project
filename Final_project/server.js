// server.js - Main entry point of the application

const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
require('dotenv').config(); // Load .env variables

const app = express();

// ---- MIDDLEWARE SETUP ----
app.set('view engine', 'ejs');          // Use EJS as template engine
app.use(express.static('public'));      // Serve CSS, images from public folder
app.use(bodyParser.urlencoded({ extended: true })); // Parse form data
app.use(cookieParser());               // Parse cookies (needed for JWT)

// ---- ROUTES IMPORT ----
const authRoutes = require('./routes/authRoutes');
const articleRoutes = require('./routes/articleRoutes');
const commentRoutes = require('./routes/commentRoutes');

// ---- USE ROUTES ----
app.use('/', authRoutes);              // /login, /register, /logout
app.use('/articles', articleRoutes);   // /articles, /articles/new, etc.
app.use('/articles', commentRoutes);   // /articles/:id/comments

// ---- HOME ROUTE ----
app.get('/', (req, res) => {
  res.redirect('/articles');           // Redirect home to article list
});

// ---- CONNECT MONGODB & START SERVER ----
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully!');
    app.listen(process.env.PORT || 5000, () => {
      console.log('Server running on http://localhost:' + (process.env.PORT || 5000));
    });
  })
  .catch((err) => {
    console.log('MongoDB connection error:', err);
  });
