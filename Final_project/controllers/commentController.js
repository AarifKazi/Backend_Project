// controllers/commentController.js - Handle Comments

const Comment = require('../models/Comment');

// ---- ADD COMMENT TO ARTICLE ----
const addComment = async (req, res) => {
  try {
    const { text } = req.body;
    const articleId = req.params.id;

    // Create new comment
    const newComment = new Comment({
      text,
      article: articleId,        // which article
      user: req.user.userId      // who commented (from JWT token)
    });

    await newComment.save(); // Save comment in MongoDB

    // Redirect back to the article page
    res.redirect('/articles/' + articleId);
  } catch (err) {
    console.log('Comment error:', err);
    res.send('Error adding comment');
  }
};

module.exports = { addComment };
