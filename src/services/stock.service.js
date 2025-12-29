const mongoose = require('mongoose');
const Stock = require('../models/stock.model');

class StockService {
    async createStock(stockData) {
        const stock = new Stock(stockData);
        return await stock.save();
    }

    async getAllStocks() {
        return await Stock.find();
    }

    async getStockById(stockId) {
        return await Stock.findById(stockId);
    }

    async updateStock(stockId, stockData) {
        return await Stock.findByIdAndUpdate(stockId, stockData, { new: true });
    }

    async deleteStock(stockId) {
        return await Stock.findByIdAndDelete(stockId);
    }
}

module.exports = new StockService();