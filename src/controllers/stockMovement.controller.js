const StockMovement = require('../models/stockMovement.model');
const Inventory = require('../models/inventory.model');
const { asyncHandler } = require('../middlewares/error.middleware');

class StockMovementController {
    createStockMovement = asyncHandler(async (req, res) => {
        const stockMovement = new StockMovement(req.body);
        await stockMovement.save();
        
        // Update inventory quantity based on movement
        const inventoryItem = await Inventory.findOne({ itemName: req.body.item });
        if (inventoryItem) {
            await inventoryItem.updateQuantity(req.body.qty);
        }
        
        // Emit real-time event
        const io = req.app.locals.io;
        if (io) {
            io.emit('stockUpdated', stockMovement);
        }
        
        res.status(201).json(stockMovement);
    });

    getAllStockMovements = asyncHandler(async (req, res) => {
        const stockMovements = await StockMovement.find().sort({ date: -1 });
        res.status(200).json(stockMovements);
    });

    getStockMovementById = asyncHandler(async (req, res) => {
        const stockMovement = await StockMovement.findById(req.params.id);
        if (!stockMovement) {
            return res.status(404).json({ message: 'Stock movement not found' });
        }
        res.status(200).json(stockMovement);
    });

    updateStockMovement = asyncHandler(async (req, res) => {
        const stockMovement = await StockMovement.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!stockMovement) {
            return res.status(404).json({ message: 'Stock movement not found' });
        }
        
        // Emit real-time event
        const io = req.app.locals.io;
        if (io) {
            io.emit('stockUpdated', stockMovement);
        }
        
        res.status(200).json(stockMovement);
    });

    deleteStockMovement = asyncHandler(async (req, res) => {
        const stockMovement = await StockMovement.findByIdAndDelete(req.params.id);
        if (!stockMovement) {
            return res.status(404).json({ message: 'Stock movement not found' });
        }
        
        // Emit real-time event
        const io = req.app.locals.io;
        if (io) {
            io.emit('stockUpdated', { id: req.params.id, deleted: true });
        }
        
        res.status(204).send();
    });
}

module.exports = new StockMovementController();