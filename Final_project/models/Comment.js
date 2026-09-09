// models/Comment.js - Comment Schema

const mongoose = require('mongoose');

// Define what a Comment looks like in the database
const commentSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true   // comment text is required
  },
  // which article this comment belongs to
  article: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Article',  // reference to Article model
    required: true
  },
  // who wrote this comment
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',     // reference to User model
    required: true
  }
}, { timestamps: true }); // auto add createdAt

module.exports = mongoose.model('Comment', commentSchema);
