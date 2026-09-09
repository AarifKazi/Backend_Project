// middleware/authMiddleware.js - Check if user is logged in

const jwt = require('jsonwebtoken');

// This middleware runs before protected routes
function isLoggedIn(req, res, next) {
  // Get token from cookie
  const token = req.cookies.token;

  // If no token found, user is not logged in
  if (!token) {
    return res.redirect('/login');
  }

  // Verify the token using our secret key
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;  // Store user info (userId, role) in req.user
    next();              // Allow request to continue
  } catch (err) {
    // Token is invalid or expired
    res.clearCookie('token');
    return res.redirect('/login');
  }
}

module.exports = isLoggedIn;
