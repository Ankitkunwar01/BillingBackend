const errorHandler = (err, req, res, next) => {
    // Log the error with more details
    console.error('Error occurred:', {
        message: err.message,
        stack: err.stack,
        url: req.url,
        method: req.method,
        timestamp: new Date().toISOString()
    });

    // Default error response
    const errorResponse = {
        success: false,
        message: err.message || 'Internal Server Error',
        timestamp: new Date().toISOString()
    };

    // Handle MongoDB connection errors
    if (err.name === 'MongoServerError' || err.name === 'MongoNetworkError' || err.message.includes('MongoServerError') || err.message.includes('MongoNetworkError')) {
        errorResponse.message = 'Database connection error. Please check if MongoDB is running.';
        errorResponse.error = err.message;
        return res.status(500).json(errorResponse);
    }

    // Handle Mongoose connection errors
    if (err.name === 'MongooseError' || err.message.includes('connection')) {
        errorResponse.message = 'Database connection failed. Please ensure MongoDB is running on localhost:27017';
        errorResponse.error = err.message;
        return res.status(500).json(errorResponse);
    }

    // Handle specific error types
    if (err.name === 'ValidationError') {
        // Mongoose validation error
        errorResponse.message = 'Validation Error';
        errorResponse.details = Object.values(err.errors).map(e => e.message);
        return res.status(400).json(errorResponse);
    }

    if (err.name === 'CastError') {
        // Mongoose cast error (e.g., invalid ID)
        errorResponse.message = 'Invalid ID format';
        return res.status(400).json(errorResponse);
    }

    if (err.code === 11000) {
        // Duplicate key error
        errorResponse.message = 'Duplicate entry found';
        return res.status(400).json(errorResponse);
    }

    if (err.name === 'JsonWebTokenError') {
        // JWT error
        errorResponse.message = 'Invalid token';
        return res.status(401).json(errorResponse);
    }

    if (err.name === 'TokenExpiredError') {
        // JWT expired error
        errorResponse.message = 'Token expired';
        return res.status(401).json(errorResponse);
    }

    // In development, include more error details
    if (process.env.NODE_ENV !== 'production') {
        errorResponse.error = err.message;
        errorResponse.stack = err.stack;
    }

    // Return the error response
    res.status(err.status || 500).json(errorResponse);
};

// Async error wrapper to catch async errors in routes
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = { errorHandler, asyncHandler };