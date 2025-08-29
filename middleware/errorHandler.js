/**
 * Error Handling Middleware for BFHL API
 * Centralized error handling for the application
 */

/**
 * 404 Not Found Handler
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
function notFoundHandler(req, res, next) {
  const error = new Error(`Route ${req.originalUrl} not found`);
  error.status = 404;
  next(error);
}

/**
 * Global Error Handler
 * @param {Error} error - Error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
function globalErrorHandler(error, req, res, next) {
  // Set default error status
  const status = error.status || 500;
  
  // Log error details (in production, use proper logging service)
  console.error('Error Details:', {
    message: error.message,
    stack: error.stack,
    url: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString(),
    ip: req.ip,
    userAgent: req.get('User-Agent')
  });

  // Prepare error response
  const errorResponse = {
    is_success: false,
    error: getErrorMessage(status),
    message: getErrorDescription(status)
  };

  // Add error details in development mode
  if (process.env.NODE_ENV === 'development') {
    errorResponse.details = {
      message: error.message,
      stack: error.stack
    };
  }

  // Send error response
  res.status(status).json(errorResponse);
}

/**
 * JSON Parse Error Handler
 * @param {Error} error - Error object
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
function jsonParseErrorHandler(error, req, res, next) {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({
      is_success: false,
      error: "Invalid JSON format",
      message: "Please check your request body for valid JSON syntax"
    });
  }
  next(error);
}

/**
 * Get user-friendly error message based on status code
 * @param {number} status - HTTP status code
 * @returns {string} - Error message
 */
function getErrorMessage(status) {
  switch (status) {
    case 400:
      return "Bad Request";
    case 401:
      return "Unauthorized";
    case 403:
      return "Forbidden";
    case 404:
      return "Not Found";
    case 405:
      return "Method Not Allowed";
    case 422:
      return "Unprocessable Entity";
    case 429:
      return "Too Many Requests";
    case 500:
      return "Internal Server Error";
    case 502:
      return "Bad Gateway";
    case 503:
      return "Service Unavailable";
    default:
      return "Unknown Error";
  }
}

/**
 * Get detailed error description based on status code
 * @param {number} status - HTTP status code
 * @returns {string} - Error description
 */
function getErrorDescription(status) {
  switch (status) {
    case 400:
      return "The request was invalid or cannot be served";
    case 401:
      return "Authentication is required and has failed or has not been provided";
    case 403:
      return "The request is understood but access is forbidden";
    case 404:
      return "The requested resource could not be found";
    case 405:
      return "The request method is not supported for this resource";
    case 422:
      return "The request was well-formed but contains semantic errors";
    case 429:
      return "Too many requests have been made in a given time period";
    case 500:
      return "An unexpected error occurred on the server";
    case 502:
      return "Invalid response from an upstream server";
    case 503:
      return "The server is temporarily unavailable";
    default:
      return "An unknown error occurred";
  }
}

/**
 * Async Error Wrapper
 * Wraps async route handlers to catch errors
 * @param {Function} fn - Async function to wrap
 * @returns {Function} - Wrapped function
 */
function asyncErrorHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

module.exports = {
  notFoundHandler,
  globalErrorHandler,
  jsonParseErrorHandler,
  asyncErrorHandler
};
