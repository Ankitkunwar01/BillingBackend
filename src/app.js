const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const routes = require('./routes');
const connectDB = require('./config/db');
const { errorHandler } = require('./middlewares/error.middleware');

const app = express();

// Middleware setup
app.use(helmet()); // Security headers

// Configure CORS for static files
const corsOptions = {
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000', 'http://192.168.1.70:5173', 'http://192.168.1.70:5174', 'http://192.168.1.77:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['Content-Disposition']
};

// More permissive CORS for static files
const staticCorsOptions = {
  origin: '*',
  methods: ['GET', 'HEAD', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false
};

// Apply CORS middleware globally
app.use(cors(corsOptions));

// Serve static files from uploads directory with proper CORS headers
app.use('/uploads', (req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Credentials', 'false');
  next();
}, express.static(path.join(__dirname, '../uploads')));

// Explicitly handle OPTIONS requests for uploads (preflight)
app.options('/uploads/*', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Credentials', 'false');
  res.sendStatus(204);
});

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Response transformer middleware to convert _id to id
app.use((req, res, next) => {
  const originalJson = res.json;
  res.json = function(data) {
    if (data && typeof data === 'object') {
      if (Array.isArray(data)) {
        data = data.map(transformId);
      } else {
        data = transformId(data);
      }
    }
    return originalJson.call(this, data);
  };
  next();
});

// Helper function to transform _id to id
function transformId(obj, visited = new WeakSet()) {
  if (!obj || typeof obj !== 'object') return obj;
  
  // Ensure visited is a WeakSet to prevent infinite recursion
  let visitedSet;
  if (visited && typeof visited.has === 'function' && typeof visited.add === 'function') {
    visitedSet = visited;
  } else {
    visitedSet = new WeakSet();
  }
  
  // Prevent infinite recursion by tracking visited objects
  if (visitedSet.has(obj)) {
    return obj;
  }
  visitedSet.add(obj);
  
  // Convert Mongoose documents to plain objects to avoid getter issues
  let plainObj = obj;
  if (obj && typeof obj.toObject === 'function') {
    try {
      plainObj = obj.toObject({ virtuals: false });
    } catch (e) {
      // If toObject fails, use the object as-is
      plainObj = obj;
    }
  }
  
  // Handle arrays
  if (Array.isArray(plainObj)) {
    return plainObj.map(item => 
      typeof item === 'object' && item !== null ? transformId(item, visitedSet) : item
    );
  }
  
  // Create a new object to avoid mutating the original
  const result = {};
  
  // Transform _id to id
  if (plainObj._id !== undefined && plainObj.id === undefined) {
    result.id = plainObj._id && typeof plainObj._id.toString === 'function' 
      ? plainObj._id.toString() 
      : plainObj._id;
  }
  
  // Recursively transform nested objects
  for (const key in plainObj) {
    // Skip Mongoose internal properties and already processed id
    if (key === '_id' || key === '__v') {
      continue;
    }
    
    // Skip if we already added id from _id
    if (key === 'id' && result.id !== undefined) {
      continue;
    }
    
    const value = plainObj[key];
    
    if (value === null || value === undefined) {
      result[key] = value;
    } else if (value instanceof Date) {
      result[key] = value;
    } else if (Array.isArray(value)) {
      result[key] = value.map(item => 
        typeof item === 'object' && item !== null ? transformId(item, visitedSet) : item
      );
    } else if (typeof value === 'object') {
      // Check if it's a Mongoose ObjectId
      if (value.constructor && (value.constructor.name === 'ObjectID' || value.constructor.name === 'ObjectId')) {
        result[key] = value.toString();
      } else {
        result[key] = transformId(value, visitedSet);
      }
    } else {
      result[key] = value;
    }
  }
  
  return result;
}

// Rate limiting - very lenient for development, normal for production
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute window
  max: process.env.NODE_ENV === 'production' ? 100 : 100000, // 100 requests in production, 100000 in development
  message: {
    error: 'Too many requests from this IP, please try again later.',
    retryAfter: '1 minute'
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  skip: (req) => {
    // Skip rate limiting for localhost in development
    if (process.env.NODE_ENV !== 'production') {
      return true; // Skip rate limiting completely in development
    }
    return false;
  }
});
app.use(limiter);

// Connect to MongoDB
connectDB();

// Routes integration
app.use('/api', routes);

// Error handling middleware (should be last)
app.use(errorHandler);

module.exports = app;