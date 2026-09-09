// controllers/articleController.js - Handle Article CRUD

const Article = require('../models/Article');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Helper: get user from cookie token (used for passing to EJS views)
function getUserFromToken(req) {
  try {
    const token = req.cookies.token;
    if (!token) return null;
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return null;
  }
}

// ---- SHOW ALL ARTICLES ----
const getAllArticles = async (req, res) => {
  try {
    const user = getUserFromToken(req); // get logged-in user (or null)

    // Find all articles, newest first, and populate author's username
    const articles = await Article.find()
      .populate('author', 'username')
      .sort({ createdAt: -1 });

    res.render('articleList', { articles, user });
  } catch (err) {
    console.log(err);
    res.send('Error fetching articles');
  }
};

// ---- SHOW MY ARTICLES (only logged-in user's articles) ----
const getMyArticles = async (req, res) => {
  try {
    const user = getUserFromToken(req);

    // Find articles where author = logged-in user's ID
    const articles = await Article.find({ author: req.user.userId })
      .populate('author', 'username')
      .sort({ createdAt: -1 });

    res.render('myArticles', { articles, user });
  } catch (err) {
    console.log(err);
    res.send('Error fetching your articles');
  }
};

// ---- SHOW SINGLE ARTICLE WITH COMMENTS ----
const getArticleById = async (req, res) => {
  try {
    const user = getUserFromToken(req);

    // Find article by ID and fill in author details
    const article = await Article.findById(req.params.id).populate('author', 'username');
    if (!article) return res.send('Article not found');

    const Comment = require('../models/Comment');
    // Find all comments for this article and fill in commenter username
    const comments = await Comment.find({ article: req.params.id }).populate('user', 'username');

    res.render('articleItem', { article, comments, user });
  } catch (err) {
    console.log(err);
    res.send('Error fetching article');
  }
};

// ---- SHOW CREATE FORM ----
const showCreateForm = (req, res) => {
  const user = getUserFromToken(req);
  res.render('articleForm', { article: null, user }); // article: null = create mode
};

// ---- CREATE NEW ARTICLE ----
const createArticle = async (req, res) => {
  try {
    const { title, content } = req.body;

    // Create new article, set author to logged-in user's ID
    const newArticle = new Article({
      title,
      content,
      author: req.user.userId
    });

    const savedArticle = await newArticle.save();

    // Add article ID to user's articles array
    await User.findByIdAndUpdate(req.user.userId, { $push: { articles: savedArticle._id } });

    res.redirect('/articles');
  } catch (err) {
    console.log(err);
    res.send('Error creating article');
  }
};

// ---- SHOW EDIT FORM ----
const showEditForm = async (req, res) => {
  try {
    const user = getUserFromToken(req);
    const article = await Article.findById(req.params.id);
    if (!article) return res.send('Article not found');

    // Only article owner or admin can edit
    if (article.author.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.send('Unauthorized: You can only edit your own articles.');
    }

    res.render('articleForm', { article, user }); // article != null = edit mode
  } catch (err) {
    console.log(err);
    res.send('Error loading edit form');
  }
};

// ---- UPDATE ARTICLE ----
const updateArticle = async (req, res) => {
  try {
    const { title, content } = req.body;
    const article = await Article.findById(req.params.id);
    if (!article) return res.send('Article not found');

    // Only article owner or admin can update
    if (article.author.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.send('Unauthorized: You can only edit your own articles.');
    }

    await Article.findByIdAndUpdate(req.params.id, { title, content });
    res.redirect('/articles/' + req.params.id);
  } catch (err) {
    console.log(err);
    res.send('Error updating article');
  }
};

// ---- DELETE ARTICLE ----
const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.send('Article not found');

    // Only article owner or admin can delete
    if (article.author.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.send('Unauthorized: You can only delete your own articles.');
    }

    await Article.findByIdAndDelete(req.params.id);

    // Remove article ID from user's articles array
    await User.findByIdAndUpdate(req.user.userId, { $pull: { articles: req.params.id } });

    res.redirect('/articles');
  } catch (err) {
    console.log(err);
    res.send('Error deleting article');
  }
};

module.exports = {
  getAllArticles,
  getMyArticles,
  getArticleById,
  showCreateForm,
  createArticle,
  showEditForm,
  updateArticle,
  deleteArticle
};
