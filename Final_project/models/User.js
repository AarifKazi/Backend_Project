// models/User.js - User Schema

const mongoose = require('mongoose');

// Define what a User looks like in the database
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true   // username is required
  },
  email: {
    type: String,
    required: true,
    unique: true     // no two users can have same email
  },
  password: {
    type: String,
    required: true   // password is required (will be hashed)
  },
  role: {
    type: String,
    enum: ['user', 'admin'],  // only these two roles allowed
    default: 'user'           // default role is user
  },
  // Array of articles written by this user
  articles: [
    {
      type: mongoose.Schema.Types.ObjectId,  // store article IDs
      ref: 'Article'                          // reference to Article model
    }
  ]
}, { timestamps: true }); // auto add createdAt and updatedAt

module.exports = mongoose.model('User', userSchema);
