const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    orderNumber: {
        type: String,
        required: false,
        unique: true,
        sparse: true
    },
    date: {
        type: String,
        required: true
    },
    items: [{
        id: String,
        name: String,
        price: Number,
        quantity: Number,
        sku: String
    }],
    lines: [{
        id: String,
        sku: String,
        name: String,
        price: Number,
        qty: Number
    }],
    totalAmount: {
        type: Number,
        required: true
    },
    customer: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'In-Progress', 'Completed', 'In-Credit'],
        default: 'Pending'
    },
    paymentMethod: {
        type: String,
        required: false
    },
    discount: {
        type: Number,
        default: 0
    },
    taxRate: {
        type: Number,
        default: 0.13
    },
    tableId: {
        type: String,
        required: false
    },
    mergedTableIds: [{
        type: String
    }],
    creditId: {
        type: String,
        required: false
    },
    address: {
        type: String,
        required: false
    },
    employeeName: {
        type: String,
        required: false
    },
    totals: {
        sub: Number,
        disc: Number,
        tax: Number,
        total: Number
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

orderSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Order', orderSchema);