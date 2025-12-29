const Order = require('../models/order.model');

// Helper function to generate unique ID with retry mechanism
async function generateUniqueOrderId() {
    let attempts = 0;
    const maxAttempts = 5;
    
    while (attempts < maxAttempts) {
        // Generate ID with timestamp, random component, and attempt number for better uniqueness
        const timestamp = Date.now().toString(36);
        const randomPart = Math.random().toString(36).slice(2, 10).toUpperCase();
        const attemptPart = attempts.toString(36);
        const id = `ORD-${timestamp}${randomPart}${attemptPart}`;
        
        // Check if ID already exists
        const existingOrder = await Order.findOne({ id });
        if (!existingOrder) {
            return id;
        }
        
        attempts++;
        // Wait a bit before retrying to reduce collision probability
        await new Promise(resolve => setTimeout(resolve, Math.random() * 10));
    }
    
    // If all attempts fail, throw an error
    throw new Error('Unable to generate unique order ID after multiple attempts');
}

// Helper function to generate unique order number with retry mechanism
async function generateUniqueOrderNumber() {
    let attempts = 0;
    const maxAttempts = 5;
    
    while (attempts < maxAttempts) {
        // Generate order number with timestamp and random component
        const timestamp = Date.now();
        const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
        const orderNumber = `O${timestamp}${randomPart}`;
        
        // Check if order number already exists
        const existingOrder = await Order.findOne({ orderNumber });
        if (!existingOrder) {
            return orderNumber;
        }
        
        attempts++;
        // Wait a bit before retrying to reduce collision probability
        await new Promise(resolve => setTimeout(resolve, Math.random() * 10));
    }
    
    // If all attempts fail, throw an error
    throw new Error('Unable to generate unique order number after multiple attempts');
}

class OrderService {
    async createOrder(orderData) {
        // Generate required fields if not provided
        if (!orderData.id) {
            orderData.id = await generateUniqueOrderId();
        }
        
        if (!orderData.date) {
            orderData.date = new Date().toISOString();
        }
        
        // Validate required fields with detailed error messages
        const { customer, lines, totals, totalAmount } = orderData;
        const missingFields = [];
        if (!customer) missingFields.push('customer');
        if (!lines) missingFields.push('lines');
        if (!totals) missingFields.push('totals');
        if (totalAmount === undefined) missingFields.push('totalAmount');
        
        if (missingFields.length > 0) {
            throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
        }
        
        // Validate lines array
        if (!Array.isArray(lines) || lines.length === 0) {
            throw new Error('Lines must be a non-empty array');
        }
        
        // Validate totals object
        if (!totals || typeof totals !== 'object') {
            throw new Error('Totals must be an object');
        }
        
        // Ensure items array exists (for backward compatibility)
        if (!orderData.items) {
            orderData.items = [];
        }
        
        // Generate orderNumber if not provided
        if (!orderData.orderNumber) {
            orderData.orderNumber = await generateUniqueOrderNumber();
        }
        
        const order = new Order(orderData);
        return await order.save();
    }

    async getAllOrders() {
        return await Order.find().sort({ createdAt: -1 });
    }

    async getOrderById(orderId) {
        // Try to find by id field first, then by _id
        let order = await Order.findOne({ id: orderId });
        if (!order) {
            order = await Order.findById(orderId);
        }
        return order;
    }

    async updateOrder(orderId, updateData) {
        // Try to update by id field first, then by _id
        let order = await Order.findOneAndUpdate({ id: orderId }, updateData, { new: true, runValidators: true });
        if (!order) {
            order = await Order.findByIdAndUpdate(orderId, updateData, { new: true, runValidators: true });
        }
        return order;
    }

    async deleteOrder(orderId) {
        // Try to delete by id field first, then by _id
        let order = await Order.findOneAndDelete({ id: orderId });
        if (!order) {
            order = await Order.findByIdAndDelete(orderId);
        }
        return order;
    }

    // Add the missing completeCheckout method
    async completeCheckout(orderData) {
        // For now, just return the order data as is
        // In a real implementation, this would handle the checkout process
        return orderData;
    }
}

module.exports = new OrderService();