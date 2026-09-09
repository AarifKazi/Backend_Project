// routes/commentRoutes.js - Comment Routes

const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const isLoggedIn = require('../middleware/authMiddleware');

// POST /articles/:id/comments - add a comment (protected)
router.post('/:id/comments', isLoggedIn, commentController.addComment);

module.exports = router;
