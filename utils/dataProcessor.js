/**
 * Data Processing Utilities for BFHL API
 * Handles classification and processing of mixed data arrays
 */

/**
 * Checks if a string represents a number
 * @param {string} str - String to check
 * @returns {boolean} - True if string is a number
 */
function isNumber(str) {
  return !isNaN(str) && !isNaN(parseFloat(str)) && isFinite(str);
}

/**
 * Checks if a string contains only alphabetic characters
 * @param {string} str - String to check
 * @returns {boolean} - True if string contains only alphabets
 */
function isAlphabet(str) {
  return /^[a-zA-Z]+$/.test(str);
}

/**
 * Checks if a character is a special character (non-alphanumeric)
 * @param {string} char - Character to check
 * @returns {boolean} - True if character is special
 */
function isSpecialCharacter(char) {
  return !/[a-zA-Z0-9]/.test(char);
}

/**
 * Extracts all alphabetic characters from a string
 * @param {string} str - Input string
 * @returns {string[]} - Array of alphabetic characters
 */
function extractAlphabets(str) {
  return str.split('').filter(char => /[a-zA-Z]/.test(char));
}

/**
 * Extracts all special characters from a string
 * @param {string} str - Input string
 * @returns {string[]} - Array of special characters
 */
function extractSpecialCharacters(str) {
  return str.split('').filter(char => isSpecialCharacter(char));
}

/**
 * Processes an array of mixed data and categorizes elements
 * @param {string[]} data - Array of mixed data elements
 * @returns {Object} - Processed data object
 */
function processData(data) {
  const result = {
    odd_numbers: [],
    even_numbers: [],
    alphabets: [],
    special_characters: [],
    sum: "0",
    concat_string: ""
  };

  let numericSum = 0;
  const allAlphabets = [];

  // Process each element in the data array
  data.forEach(element => {
    const elementStr = String(element);

    // Check if element is a pure number
    if (isNumber(elementStr)) {
      const num = parseInt(elementStr);
      if (num % 2 === 0) {
        result.even_numbers.push(elementStr);
      } else {
        result.odd_numbers.push(elementStr);
      }
      numericSum += num;
    }
    // Check if element is pure alphabetic string
    else if (isAlphabet(elementStr)) {
      result.alphabets.push(elementStr.toUpperCase());
      // Extract individual characters for concat_string
      allAlphabets.push(...extractAlphabets(elementStr));
    }
    // Handle mixed strings or special characters
    else {
      // Extract alphabets from mixed strings
      const alphabetsInElement = extractAlphabets(elementStr);
      if (alphabetsInElement.length > 0) {
        // If it has alphabets, treat as alphabet string
        result.alphabets.push(elementStr.toUpperCase());
        allAlphabets.push(...alphabetsInElement);
      }

      // Extract special characters
      const specialChars = extractSpecialCharacters(elementStr);
      result.special_characters.push(...specialChars);
    }
  });

  // Remove duplicates from special characters
  result.special_characters = [...new Set(result.special_characters)];

  // Set the sum as string
  result.sum = numericSum.toString();

  // Generate concat_string with alternating case
  result.concat_string = generateConcatString(allAlphabets);

  return result;
}

/**
 * Generates concatenated string with alternating case
 * @param {string[]} alphabets - Array of alphabetic characters
 * @returns {string} - Concatenated string with alternating case
 */
function generateConcatString(alphabets) {
  if (alphabets.length === 0) {
    return "";
  }

  // Reverse the order of alphabets
  const reversedAlphabets = [...alphabets].reverse();
  
  let result = "";
  
  // Apply alternating case starting with the original case
  reversedAlphabets.forEach((char, index) => {
    if (index % 2 === 0) {
      // Keep original case for even indices (first character keeps its case)
      result += char;
    } else {
      // Apply lowercase for odd indices
      result += char.toLowerCase();
    }
  });

  return result;
}

/**
 * Validates input data array
 * @param {any} data - Data to validate
 * @returns {Object} - Validation result
 */
function validateInput(data) {
  if (!data) {
    return {
      isValid: false,
      error: "Data field is required"
    };
  }

  if (!Array.isArray(data)) {
    return {
      isValid: false,
      error: "Data must be an array"
    };
  }

  return {
    isValid: true,
    error: null
  };
}

module.exports = {
  processData,
  validateInput,
  isNumber,
  isAlphabet,
  isSpecialCharacter,
  extractAlphabets,
  extractSpecialCharacters,
  generateConcatString
};
