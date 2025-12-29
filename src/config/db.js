const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/labh_billing';
        await mongoose.connect(connectionString, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            maxPoolSize: 10, // Connection pooling
            serverSelectionTimeoutMS: 10000, // Increased timeout
            socketTimeoutMS: 45000,
        });
        console.log('MongoDB connected successfully with connection pooling');
        
        // Handle connection events
        mongoose.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        });
        
        mongoose.connection.on('disconnected', () => {
            console.warn('MongoDB disconnected. Attempting to reconnect...');
        });
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        console.error('Please ensure MongoDB is running on localhost:27017');
        console.error('You can start MongoDB with: mongod (or start the MongoDB service)');
        // Don't exit in development - allow server to start and show errors in API responses
        if (process.env.NODE_ENV === 'production') {
            process.exit(1);
        }
    }
};

module.exports = connectDB;