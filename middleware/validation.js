/**
 * Validation Middleware for BFHL API
 * Handles input validation and sanitization
 */

const { validateInput } = require('../utils/dataProcessor');

/**
 * Validates the request body for BFHL endpoint
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
function validateBfhlRequest(req, res, next) {
  try {
    // Check if request body exists
    if (!req.body) {
      return res.status(400).json({
        is_success: false,
        error: "Request body is required",
        message: "Please provide a valid JSON body with 'data' field"
      });
    }

    // Extract data from request body
    const { data, user_full_name, user_dob, user_email, user_roll_number } = req.body;

    // Validate input using utility function
    const validation = validateInput(data);
    
    if (!validation.isValid) {
      return res.status(400).json({
        is_success: false,
        error: validation.error,
        message: "Please provide a valid array in the 'data' field"
      });
    }

    // Sanitize data - ensure all elements are strings
    req.body.data = data.map(item => String(item));

    // Validate optional user fields if provided
    if (user_full_name && typeof user_full_name !== 'string') {
      return res.status(400).json({
        is_success: false,
        error: "Invalid user_full_name",
        message: "user_full_name must be a string"
      });
    }

    if (user_dob && (typeof user_dob !== 'string' || !/^\d{8}$/.test(user_dob))) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid user_dob",
        message: "user_dob must be a string in DDMMYYYY format"
      });
    }

    if (user_email && (typeof user_email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user_email))) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid user_email",
        message: "user_email must be a valid email address"
      });
    }

    if (user_roll_number && typeof user_roll_number !== 'string') {
      return res.status(400).json({
        is_success: false,
        error: "Invalid user_roll_number",
        message: "user_roll_number must be a string"
      });
    }

    // Continue to next middleware
    next();
  } catch (error) {
    return res.status(400).json({
      is_success: false,
      error: "Invalid request format",
      message: "Please check your request body format"
    });
  }
}

/**
 * Validates request content type
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
function validateContentType(req, res, next) {
  if (req.method === 'POST' && !req.is('application/json')) {
    return res.status(400).json({
      is_success: false,
      error: "Invalid content type",
      message: "Content-Type must be application/json"
    });
  }
  next();
}

/**
 * Rate limiting configuration
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
function createRateLimitHandler() {
  return (req, res, next) => {
    // Basic rate limiting logic can be implemented here
    // For production, use express-rate-limit package
    next();
  };
}

module.exports = {
  validateBfhlRequest,
  validateContentType,
  createRateLimitHandler
};
