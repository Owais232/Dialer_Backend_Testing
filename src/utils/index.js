// Utility functions

// Example: Format response
const formatResponse = (data, message = 'Success', statusCode = 200) => {
  return {
    status: statusCode,
    message,
    data
  };
};

// Example: Error response
const formatError = (message = 'Error', statusCode = 400) => {
  return {
    status: statusCode,
    message,
    error: true
  };
};

// Example: Async handler wrapper
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = {
  formatResponse,
  formatError,
  asyncHandler
};

