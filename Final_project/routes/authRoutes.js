// routes/authRoutes.js - Authentication Routes

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Show register form
router.get('/register', authController.showRegisterForm);

// Handle register form submission
router.post('/register', authController.registerUser);

// Show login form
router.get('/login', authController.showLoginForm);

// Handle login form submission
router.post('/login', authController.loginUser);

// Handle logout
router.get('/logout', authController.logoutUser);

module.exports = router;
