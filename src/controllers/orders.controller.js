const OrderService = require('../services/orders.service');
const tablesService = require('../services/tables.service');

class OrdersController {
    // Create a new order
    async createOrder(req, res) {
        try {
            const order = await OrderService.createOrder(req.body);
            
            // Emit real-time event
            const io = req.app.locals.io;
            if (io) {
                io.emit('orderUpdated', order);
                console.log('Order created and broadcasted to clients:', order.id);
            } else {
                console.warn('Socket.IO not available for order creation broadcast');
            }
            
            res.status(201).send(order);
        } catch (error) {
            console.error(' Error creating order:', error);
            
            // Handle duplicate key error specifically
            if (error.code === 11000) {
                if (error.keyPattern && error.keyPattern.id) {
                    return res.status(409).json({ 
                        message: 'Order ID already exists. Please try again.', 
                        error: 'Duplicate order ID',
                        duplicateKey: error.keyValue.id
                    });
                } else if (error.keyPattern && error.keyPattern.orderNumber) {
                    return res.status(409).json({ 
                        message: 'Order number already exists. Please try again.', 
                        error: 'Duplicate order number',
                        duplicateKey: error.keyValue.orderNumber
                    });
                }
            }
            
            res.status(400).json({ message: 'Error creating order', error: error.message });
        }
    }

    // Get all orders
    async getAllOrders(req, res) {
        try {
            const orders = await OrderService.getAllOrders();
            res.status(200).send(orders);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching orders', error: error.message });
        }
    }

    // Get an order by ID
    async getOrderById(req, res) {
        try {
            const order = await OrderService.getOrderById(req.params.id);
            if (!order) {
                return res.status(404).send({ message: 'Order not found' });
            }
            res.status(200).send(order);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching order', error: error.message });
        }
    }

    // Update an order by ID
    async updateOrder(req, res) {
        try {
            const order = await OrderService.updateOrder(req.params.id, req.body);
            if (!order) {
                console.warn('⚠️ Order not found for update:', req.params.id);
                return res.status(404).send({ message: 'Order not found' });
            }
            
            // Emit real-time event
            const io = req.app.locals.io;
            if (io) {
                io.emit('orderUpdated', order);
                console.log('✅ Order updated and broadcasted to clients:', order.id);
            } else {
                console.warn('⚠️ Socket.IO not available for order update broadcast');
            }
            
            res.status(200).send(order);
        } catch (error) {
            console.error('❌ Error updating order:', error);
            res.status(400).json({ message: 'Error updating order', error: error.message });
        }
    }

    // Delete an order by ID
    async deleteOrder(req, res) {
        try {
            const order = await OrderService.deleteOrder(req.params.id);
            if (!order) {
                console.warn('⚠️ Order not found for deletion:', req.params.id);
                return res.status(404).send({ message: 'Order not found' });
            }
            
            // Emit real-time event
            const io = req.app.locals.io;
            if (io) {
                io.emit('orderUpdated', { id: req.params.id, deleted: true });
                console.log('✅ Order deleted and broadcasted to clients:', req.params.id);
            } else {
                console.warn('⚠️ Socket.IO not available for order deletion broadcast');
            }
            
            res.status(200).send(order);
        } catch (error) {
            console.error('❌ Error deleting order:', error);
            res.status(500).json({ message: 'Error deleting order', error: error.message });
        }
    }

    // Complete checkout / confirm payment
    async confirmPayment(req, res, next) {
        try {
            // ...existing checkout logic that saves sale/receipt/order...
            const result = await ordersService.completeCheckout(req.body);

            // if this order had a table, mark it available and clear order data
            if (result && result.tableId) {
                try {
                    await tablesService.clearTableOrder(result.tableId);
                    await tablesService.setTableStatus(result.tableId, 'available');
                } catch (err) {
                    // log but don't fail the main response
                    console.error('Failed to clear table order:', err);
                }
            }

            return res.json(result);
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new OrdersController();