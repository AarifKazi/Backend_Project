// models/Article.js - Article Schema

const mongoose = require('mongoose');

// Define what an Article looks like in the database
const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true   // title is required
  },
  content: {
    type: String,
    required: true   // content is required
  },
  // author stores the User's ObjectId (reference to User)
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',     // reference to User model (used in populate)
    required: true
  }
}, { timestamps: true }); // auto add createdAt and updatedAt

module.exports = mongoose.model('Article', articleSchema);
