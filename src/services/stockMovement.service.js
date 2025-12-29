const mongoose = require('mongoose');
const StockMovement = require('../models/stockMovement.model');

class StockMovementService {
    async createStockMovement(data) {
        const stockMovement = new StockMovement(data);
        return await stockMovement.save();
    }

    async getAllStockMovements() {
        return await StockMovement.find().sort({ date: -1 });
    }

    async getStockMovementById(id) {
        return await StockMovement.findById(id);
    }

    async updateStockMovement(id, data) {
        return await StockMovement.findByIdAndUpdate(id, data, { new: true });
    }

    async deleteStockMovement(id) {
        return await StockMovement.findByIdAndDelete(id);
    }
}

module.exports = new StockMovementService();