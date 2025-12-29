const Inventory = require('../models/inventory.model');
const { asyncHandler } = require('../middlewares/error.middleware');

class InventoryController {
    createInventory = asyncHandler(async (req, res) => {
        const inventoryItem = new Inventory(req.body);
        await inventoryItem.save();
        
        // Emit real-time event
        const io = req.app.locals.io;
        if (io) {
            io.emit('inventoryUpdated', inventoryItem);
        }
        
        res.status(201).json(inventoryItem);
    });

    getAllInventory = asyncHandler(async (req, res) => {
        const inventoryItems = await Inventory.find();
        res.status(200).json(inventoryItems);
    });

    getInventoryById = asyncHandler(async (req, res) => {
        const inventoryItem = await Inventory.findById(req.params.id);
        if (!inventoryItem) {
            return res.status(404).json({ message: 'Inventory item not found' });
        }
        res.status(200).json(inventoryItem);
    });

    updateInventory = asyncHandler(async (req, res) => {
        const inventoryItem = await Inventory.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!inventoryItem) {
            return res.status(404).json({ message: 'Inventory item not found' });
        }
        
        // Emit real-time event
        const io = req.app.locals.io;
        if (io) {
            io.emit('inventoryUpdated', inventoryItem);
        }
        
        res.status(200).json(inventoryItem);
    });

    deleteInventory = asyncHandler(async (req, res) => {
        const inventoryItem = await Inventory.findByIdAndDelete(req.params.id);
        if (!inventoryItem) {
            return res.status(404).json({ message: 'Inventory item not found' });
        }
        
        // Emit real-time event
        const io = req.app.locals.io;
        if (io) {
            io.emit('inventoryUpdated', { id: req.params.id, deleted: true });
        }
        
        res.status(204).send();
    });
}

module.exports = new InventoryController();