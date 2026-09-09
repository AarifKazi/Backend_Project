// middleware/roleMiddleware.js - Check user role

// This function returns a middleware that checks the user's role
function allowRole(role) {
  return function(req, res, next) {
    // req.user is set by authMiddleware
    if (req.user && req.user.role === role) {
      next(); // Role matches, allow request
    } else {
      // Role doesn't match, deny access
      res.status(403).send('Access Denied: You do not have permission to do this.');
    }
  };
}

module.exports = allowRole;
