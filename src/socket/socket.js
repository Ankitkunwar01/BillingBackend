const socketIO = require('socket.io');

// Function to initialize Socket.IO
const initializeSocket = (server) => {
    const io = socketIO(server, {
        cors: {
            origin: "*", // Configure this appropriately for production
            methods: ["GET", "POST"]
        }
    });

    // Handle socket connections
    io.on('connection', (socket) => {
        console.log('A user connected:', socket.id);

        // Handle order updates
        socket.on('orderUpdate', (data) => {
            console.log('Order update received:', data);
            // Broadcast to all connected clients
            io.emit('orderUpdated', data);
        });

        // Handle inventory updates
        socket.on('inventoryUpdate', (data) => {
            console.log('Inventory update received:', data);
            // Broadcast to all connected clients
            io.emit('inventoryUpdated', data);
        });

        // Handle stock updates
        socket.on('stockUpdate', (data) => {
            console.log('Stock update received:', data);
            // Broadcast to all connected clients
            io.emit('stockUpdated', data);
        });

        // Handle table updates
        socket.on('tableUpdate', (data) => {
            console.log('Table update received:', data);
            // Broadcast to all connected clients
            io.emit('tableUpdated', data);
        });

        // Handle receipt updates
        socket.on('receiptUpdate', (data) => {
            console.log('Receipt update received:', data);
            // Broadcast to all connected clients
            io.emit('receiptUpdated', data);
        });

        // Handle disconnect
        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });

    return io;
};

module.exports = { initializeSocket };