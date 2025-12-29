const StockService = require('../services/stock.service');

class StockController {
    async getAllStocks(req, res) {
        try {
            const stocks = await StockService.getAllStocks();
            res.status(200).json(stocks);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving stocks', error: error.message });
        }
    }

    async getStockById(req, res) {
        const { id } = req.params;
        try {
            const stock = await StockService.getStockById(id);
            if (!stock) {
                return res.status(404).json({ message: 'Stock not found' });
            }
            res.status(200).json(stock);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving stock', error: error.message });
        }
    }

    async createStock(req, res) {
        try {
            const newStock = await StockService.createStock(req.body);
            
            // Emit real-time event
            const io = req.app.locals.io;
            if (io) {
                io.emit('stockUpdated', newStock);
            }
            
            res.status(201).json(newStock);
        } catch (error) {
            res.status(400).json({ message: 'Error creating stock', error: error.message });
        }
    }

    async updateStock(req, res) {
        const { id } = req.params;
        try {
            const updatedStock = await StockService.updateStock(id, req.body);
            if (!updatedStock) {
                return res.status(404).json({ message: 'Stock not found' });
            }
            
            // Emit real-time event
            const io = req.app.locals.io;
            if (io) {
                io.emit('stockUpdated', updatedStock);
            }
            
            res.status(200).json(updatedStock);
        } catch (error) {
            res.status(400).json({ message: 'Error updating stock', error: error.message });
        }
    }

    async deleteStock(req, res) {
        const { id } = req.params;
        try {
            const deletedStock = await StockService.deleteStock(id);
            if (!deletedStock) {
                return res.status(404).json({ message: 'Stock not found' });
            }
            
            // Emit real-time event
            const io = req.app.locals.io;
            if (io) {
                io.emit('stockUpdated', { id, deleted: true });
            }
            
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting stock', error: error.message });
        }
    }
}

module.exports = new StockController();