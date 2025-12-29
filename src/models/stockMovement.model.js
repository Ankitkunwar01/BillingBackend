const mongoose = require('mongoose');

const stockMovementSchema = new mongoose.Schema({
    item: {
        type: String,
        required: true
    },
    reason: {
        type: String,
        required: true,
        enum: ['Purchase', 'Sales', 'Wastage', 'Adjustment']
    },
    qty: {
        type: Number,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

stockMovementSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('StockMovement', stockMovementSchema);