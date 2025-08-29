/**
 * BFHL Route Handler
 * Handles the main BFHL endpoint logic
 */

const express = require('express');
const router = express.Router();
const { processData } = require('../utils/dataProcessor');
const { validateBfhlRequest, validateContentType } = require('../middleware/validation');

// Load environment variables
require('dotenv').config();

/**
 * GET /bfhl - Health check endpoint
 */
router.get('/', (req, res) => {
  try {
    res.status(200).json({
      is_success: true,
      message: "BFHL API is running",
      endpoints: {
        POST: "/bfhl - Process data array"
      }
    });
  } catch (error) {
    res.status(500).json({
      is_success: false,
      error: "Internal server error"
    });
  }
});

/**
 * POST /bfhl - Main data processing endpoint
 */
router.post('/', validateContentType, validateBfhlRequest, (req, res) => {
  try {
    // Extract data and optional user info from validated request
    const { 
      data, 
      user_full_name, 
      user_dob, 
      user_email, 
      user_roll_number 
    } = req.body;

    // Process the data using utility functions
    const processedData = processData(data);

    // Get user information from request body or fall back to environment variables
    const userFullName = user_full_name || process.env.USER_FULL_NAME || 'john_doe';
    const userDob = user_dob || process.env.USER_DOB || '17091999';
    const userEmail = user_email || process.env.USER_EMAIL || 'john@xyz.com';
    const userRollNumber = user_roll_number || process.env.USER_ROLL_NUMBER || 'ABCD123';

    // Create user_id in the required format (full_name_ddmmyyyy)
    const userId = `${userFullName}_${userDob}`.toLowerCase();

    // Construct the response
    const response = {
      is_success: true,
      user_id: userId,
      email: userEmail,
      roll_number: userRollNumber,
      odd_numbers: processedData.odd_numbers,
      even_numbers: processedData.even_numbers,
      alphabets: processedData.alphabets,
      special_characters: processedData.special_characters,
      sum: processedData.sum,
      concat_string: processedData.concat_string
    };

    // Send successful response
    res.status(200).json(response);

  } catch (error) {
    console.error('Error processing BFHL request:', error);
    
    // Send error response
    res.status(500).json({
      is_success: false,
      error: "Internal server error",
      message: "An error occurred while processing your request"
    });
  }
});

/**
 * Handle unsupported methods
 */
router.all('/', (req, res) => {
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.status(405).json({
      is_success: false,
      error: "Method not allowed",
      message: "Only GET and POST methods are supported",
      allowed_methods: ["GET", "POST"]
    });
  }
});

module.exports = router;
