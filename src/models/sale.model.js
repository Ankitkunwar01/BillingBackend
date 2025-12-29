const mongoose = require('mongoose');

const receiptSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    receiptNumber: {
        type: String,
        required: true,
        unique: true
    },
    orderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order',
        required: false
    },
    date: {
        type: String,
        required: true
    },
    customer: {
        type: String,
        required: true
    },
    paymentMethod: {
        type: String,
        required: true
    },
    discount: {
        type: Number,
        default: 0
    },
    taxRate: {
        type: Number,
        default: 0.13
    },
    lines: [{
        id: String,
        sku: String,
        name: String,
        price: Number,
        qty: Number
    }],
    totals: {
        sub: Number,
        disc: Number,
        tax: Number,
        total: Number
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
    amount: {
        type: Number,
        required: true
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

module.exports = mongoose.model('Receipt', receiptSchema);