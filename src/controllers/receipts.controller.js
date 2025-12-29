const ReceiptService = require('../services/receipts.service');

// Get all receipts
const getAllReceipts = async (req, res) => {
    try {
        const receipts = await ReceiptService.getAllReceipts();
        res.status(200).json(receipts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get receipt by ID
const getReceiptById = async (req, res) => {
    try {
        const receipt = await ReceiptService.getReceiptById(req.params.id);
        if (!receipt) {
            return res.status(404).json({ message: 'Receipt not found' });
        }
        res.status(200).json(receipt);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new receipt
const createReceipt = async (req, res) => {
    try {
        const receipt = await ReceiptService.createReceipt(req.body);
        
        // Emit real-time event
        const io = req.app.locals.io;
        if (io) {
            io.emit('receiptUpdated', receipt);
            console.log('✅ Receipt created and broadcasted to clients:', receipt.id);
        } else {
            console.warn('⚠️ Socket.IO not available for receipt creation broadcast');
        }
        
        res.status(201).json(receipt);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update a receipt by ID
const updateReceipt = async (req, res) => {
    try {
        const receipt = await ReceiptService.updateReceipt(req.params.id, req.body);
        if (!receipt) {
            return res.status(404).json({ message: 'Receipt not found' });
        }
        
        // Emit real-time event
        const io = req.app.locals.io;
        if (io) {
            io.emit('receiptUpdated', receipt);
            console.log('✅ Receipt updated and broadcasted to clients:', receipt.id);
        } else {
            console.warn('⚠️ Socket.IO not available for receipt update broadcast');
        }
        
        res.status(200).json(receipt);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete a receipt by ID
const deleteReceipt = async (req, res) => {
    try {
        const receipt = await ReceiptService.deleteReceipt(req.params.id);
        if (!receipt) {
            return res.status(404).json({ message: 'Receipt not found' });
        }
        
        // Emit real-time event
        const io = req.app.locals.io;
        if (io) {
            io.emit('receiptUpdated', { id: req.params.id, deleted: true });
            console.log('✅ Receipt deleted and broadcasted to clients:', req.params.id);
        } else {
            console.warn('⚠️ Socket.IO not available for receipt deletion broadcast');
        }
        
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllReceipts,
    getReceiptById,
    createReceipt,
    updateReceipt,
    deleteReceipt
};