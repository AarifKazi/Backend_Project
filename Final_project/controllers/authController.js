// controllers/authController.js - Handle Register, Login, Logout

const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ---- SHOW REGISTER FORM ----
const showRegisterForm = (req, res) => {
  res.render('register', { error: null, user: null }); // user: null = not logged in
};

// ---- HANDLE REGISTRATION ----
const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    // Check if email already exists in database
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render('register', { error: 'Email already exists. Try logging in.', user: null });
    }

    // Hash the password (10 = salt rounds, higher = more secure but slower)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user with hashed password, default role is 'user'
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role: 'user'  // normal users cannot choose admin role
    });

    await newUser.save(); // Save user in MongoDB

    // Redirect to login page after successful registration
    res.redirect('/login');

  } catch (err) {
    console.log('Registration error:', err);
    res.render('register', { error: 'Something went wrong. Try again.', user: null });
  }
};

// ---- SHOW LOGIN FORM ----
const showLoginForm = (req, res) => {
  res.render('login', { error: null, user: null });
};

// ---- HANDLE LOGIN ----
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.render('login', { error: 'Invalid email or password.', user: null });
    }

    // Compare entered password with hashed password in database
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.render('login', { error: 'Invalid email or password.', user: null });
    }

    // Create JWT token with user info in payload
    const token = jwt.sign(
      { userId: user._id, role: user.role, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }  // Token expires in 1 day
    );

    // Store JWT token in a cookie named 'token'
    res.cookie('token', token, { httpOnly: true }); // httpOnly = JS can't access it

    // Redirect to article list after login
    res.redirect('/articles');

  } catch (err) {
    console.log('Login error:', err);
    res.render('login', { error: 'Something went wrong. Try again.', user: null });
  }
};

// ---- HANDLE LOGOUT ----
const logoutUser = (req, res) => {
  res.clearCookie('token'); // Remove the token cookie
  res.redirect('/login');   // Go back to login page
};

module.exports = { showRegisterForm, registerUser, showLoginForm, loginUser, logoutUser };
