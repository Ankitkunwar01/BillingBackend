const mongoose = require('mongoose');
const Inventory = require('../models/inventory.model');

class InventoryService {
    async createInventory(data) {
        const inventory = new Inventory(data);
        return await inventory.save();
    }

    async getAllInventories() {
        return await Inventory.find();
    }

    async getInventoryById(id) {
        return await Inventory.findById(id);
    }

    async updateInventory(id, data) {
        return await Inventory.findByIdAndUpdate(id, data, { new: true });
    }

    async deleteInventory(id) {
        return await Inventory.findByIdAndDelete(id);
    }
}

module.exports = new InventoryService();