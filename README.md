# BFHL REST API

A production-ready Node.js REST API application built with Express.js for processing mixed data arrays. The API categorizes input data into numbers, alphabets, and special characters while performing various data transformations.

## 🚀 Features

- **Data Processing**: Categorizes mixed arrays into numbers, alphabets, and special characters
- **Number Operations**: Separates odd/even numbers and calculates sum
- **String Manipulation**: Advanced concatenation with alternating case logic
- **Input Validation**: Comprehensive request validation and sanitization
- **Error Handling**: Robust error handling with detailed error responses
- **Security**: Helmet security headers, CORS, and rate limiting
- **Logging**: Request logging with Morgan
- **Environment Configuration**: Configurable via environment variables
- **Production Ready**: Graceful shutdown, health checks, and monitoring endpoints

## 📋 Prerequisites

- Node.js (>= 14.0.0)
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bfhl-rest-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your details:
   ```env
   # Server Configuration
   PORT=3000
   NODE_ENV=development
   
   # User Information (Replace with your actual details)
   USER_FULL_NAME=john_doe
   USER_DOB=17091999
   USER_EMAIL=john@xyz.com
   USER_ROLL_NUMBER=ABCD123
   
   # Security
   API_RATE_LIMIT=100
   ```

4. **Start the server**
   
   **Development:**
   ```bash
   npm run dev
   ```
   
   **Production:**
   ```bash
   npm start
   ```

## 📡 API Endpoints

### Health Check
- **GET** `/` - API health check
- **GET** `/health` - Detailed health status
- **GET** `/bfhl` - BFHL endpoint information

### Main Endpoint
- **POST** `/bfhl` - Process data array

## 📝 API Usage

### Request Format

#### Basic Request (uses environment defaults)
```http
POST /bfhl
Content-Type: application/json

{
  "data": ["array", "of", "mixed", "values", "1", "2", "$", "a"]
}
```

#### Request with Custom User Information
```http
POST /bfhl
Content-Type: application/json

{
  "data": ["array", "of", "mixed", "values", "1", "2", "$", "a"],
  "user_full_name": "your_name",
  "user_dob": "15031999",
  "user_email": "your@email.com",
  "user_roll_number": "YOUR123"
}
```

#### Field Descriptions
- `data` (required): Array of mixed values to process
- `user_full_name` (optional): Your full name (string)
- `user_dob` (optional): Date of birth in DDMMYYYY format (string)
- `user_email` (optional): Valid email address (string)
- `user_roll_number` (optional): College roll number (string)

**Priority Order**: Request body → Environment variables → Hardcoded defaults

### Response Format
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["2"],
  "alphabets": ["ARRAY", "OF", "VALUES", "A"],
  "special_characters": ["$"],
  "sum": "3",
  "concat_string": "aSeUlAvFoYaRrA"
}
```

## 🧪 Test Cases

### Test Case 1: Mixed Data
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a","1","334","4","R", "$"]}'
```

**Expected Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### Test Case 2: Alphabetic Strings
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["A","ABcD","DOE"]}'
```

**Expected Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": [],
  "even_numbers": [],
  "alphabets": ["A", "ABCD", "DOE"],
  "special_characters": [],
  "sum": "0",
  "concat_string": "EoDdCbAa"
}
```

### Test Case 3: Empty Array
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": []}'
```

### Test Case 4: Numbers Only
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["1", "2", "3", "4", "5"]}'
```

### Test Case 5: Special Characters Only
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["$", "@", "#", "%", "&"]}'
```

## 🔧 Core Logic

### Data Categorization
1. **Numbers**: Parsed as integers, separated into odd/even arrays
2. **Alphabets**: Extracted from strings, converted to uppercase
3. **Special Characters**: Non-alphanumeric characters

### Concatenation Logic (concat_string)
1. Extract all alphabetic characters from input
2. Reverse the order of characters
3. Apply alternating case starting with original case
4. Example: `["A", "b", "C"]` → `"CbA"` → `"cBa"`

### Sum Calculation
- Sums all numeric values in the input array
- Returns result as a string

## 🏗️ Project Structure

```
bfhl-rest-api/
├── server.js                 # Main server file
├── package.json              # Dependencies and scripts
├── env.example               # Environment variables template
├── README.md                 # Project documentation
├── routes/
│   └── bfhl.js              # BFHL route handlers
├── middleware/
│   ├── validation.js        # Input validation middleware
│   └── errorHandler.js      # Error handling middleware
└── utils/
    └── dataProcessor.js     # Core data processing logic
```

## 🛡️ Security Features

- **Helmet**: Security headers protection
- **CORS**: Cross-origin resource sharing configuration
- **Rate Limiting**: API request rate limiting
- **Input Validation**: Request body validation and sanitization
- **Error Handling**: Secure error responses without internal details

## 🚀 Deployment

### Environment Variables for Production
```env
NODE_ENV=production
PORT=3000
USER_FULL_NAME=your_full_name
USER_DOB=ddmmyyyy
USER_EMAIL=your@email.com
USER_ROLL_NUMBER=YOUR123
API_RATE_LIMIT=1000
```

### Deployment Platforms

#### Heroku
```bash
# Install Heroku CLI and login
heroku create your-app-name
heroku config:set NODE_ENV=production
heroku config:set USER_FULL_NAME=your_name
heroku config:set USER_DOB=17091999
heroku config:set USER_EMAIL=your@email.com
heroku config:set USER_ROLL_NUMBER=YOUR123
git push heroku main
```

#### Vercel
```bash
# Install Vercel CLI
npm i -g vercel
vercel --prod
```

#### Railway
```bash
# Connect to Railway
railway login
railway new
railway up
```

## 📊 Monitoring

### Health Check Endpoints
- **GET** `/health` - Returns server health status
- **GET** `/` - Basic API information

### Logging
- Development: Detailed console logging with Morgan 'dev' format
- Production: Combined log format suitable for log aggregation

## 🐛 Error Handling

The API returns standardized error responses:

```json
{
  "is_success": false,
  "error": "Error type",
  "message": "Detailed error description"
}
```

### Common Error Codes
- `400` - Bad Request (invalid input)
- `404` - Not Found (invalid endpoint)
- `405` - Method Not Allowed
- `429` - Too Many Requests
- `500` - Internal Server Error

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes with proper tests
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support or questions, please contact:
- Email: [Your Email]
- GitHub: [Your GitHub Profile]

---

**Built with ❤️ using Node.js and Express.js**
# Bajaj-Fullstack-Assignment
