// Custom middleware functions

// Example: Error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error'
  });
};

// Example: Authentication middleware
const authenticate = (req, res, next) => {
  // Add your authentication logic here
  next();
};

// Example: Validation middleware
const validateRequest = (req, res, next) => {
  // Add your validation logic here
  next();
};

module.exports = {
  errorHandler,
  authenticate,
  validateRequest
};

