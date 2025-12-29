const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
    itemName: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
        min: 0,
    },
    unit: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    supplier: {
        type: String,
        required: true,
    },
    lastUpdated: {
        type: Date,
        default: Date.now,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

inventorySchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Add a method to update quantity
inventorySchema.methods.updateQuantity = function(change) {
    this.quantity = Math.max(0, this.quantity + change);
    this.lastUpdated = Date.now();
    return this.save();
};

const Inventory = mongoose.model('Inventory', inventorySchema);

module.exports = Inventory;