// routes/articleRoutes.js - Article Routes

const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
const isLoggedIn = require('../middleware/authMiddleware');

// GET /articles - show all articles (public)
router.get('/', articleController.getAllArticles);

// GET /articles/my-articles - show only my articles (protected)
router.get('/my-articles', isLoggedIn, articleController.getMyArticles);

// GET /articles/new - show create form (protected)
router.get('/new', isLoggedIn, articleController.showCreateForm);

// POST /articles - create article (protected)
router.post('/', isLoggedIn, articleController.createArticle);

// GET /articles/:id - show one article
router.get('/:id', articleController.getArticleById);

// GET /articles/edit/:id - show edit form (protected)
router.get('/edit/:id', isLoggedIn, articleController.showEditForm);

// POST /articles/update/:id - update article (protected)
router.post('/update/:id', isLoggedIn, articleController.updateArticle);

// GET /articles/delete/:id - delete article (protected)
router.get('/delete/:id', isLoggedIn, articleController.deleteArticle);

module.exports = router;
