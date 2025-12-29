const express = require('express');
const http = require('http');
const app = require('./app');
const { initializeSocket } = require('./socket/socket');

const PORT = process.env.PORT || 3003; // Changed from 3002 to 3003

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
const io = initializeSocket(server);

// Attach io to app for access in controllers
app.locals.io = io;

// Start the server
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

module.exports = { io };