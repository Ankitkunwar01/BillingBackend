const mongoose = require('mongoose');

// Define a schema for the order lines
const lineSchema = new mongoose.Schema({
    id: String,
    sku: String,
    name: String,
    price: Number,
    qty: Number
}, { _id: false });

// Define a schema for the order totals
const totalsSchema = new mongoose.Schema({
    sub: Number,
    tax: Number,
    total: Number
}, { _id: false });

// Define a schema for the order
const orderSchema = new mongoose.Schema({
    id: String,
    tableId: String,
    mergedTableIds: [{ type: String }],
    date: String,
    customer: String,
    paymentMethod: String,
    discount: Number,
    taxRate: Number,
    lines: [lineSchema],
    totals: totalsSchema,
    totalAmount: Number,
    status: String
}, { _id: false });

const tableSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['available', 'booked'],
        default: 'available',
    },
    customer: {
        type: String,
        required: false,
    },
    order: {
        type: orderSchema,
        required: false
    },
    mergedTableIds: {
        type: [{
            type: String
        }],
        default: undefined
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

// Add indexes for better query performance
tableSchema.index({ id: 1 });
tableSchema.index({ status: 1 });

// Middleware to update the updatedAt field before saving
tableSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

// Middleware to update the updatedAt field before updating
tableSchema.pre('findOneAndUpdate', function (next) {
    this.set({ updatedAt: Date.now() });
    next();
});

// Add a post-save hook to log when a table with an order is saved
tableSchema.post('save', function(doc) {
    if (doc.order) {
        console.log('📝 Table saved with order:', {
            tableId: doc.id,
            orderId: doc.order.id,
            orderLines: doc.order.lines ? doc.order.lines.length : 0,
            orderTotal: doc.order.totalAmount
        });
    }
});

// Add a post-findOneAndUpdate hook to log when a table with an order is updated
tableSchema.post('findOneAndUpdate', function(doc) {
    if (doc && doc.order) {
        console.log('📝 Table updated with order:', {
            tableId: doc.id,
            orderId: doc.order.id,
            orderLines: doc.order.lines ? doc.order.lines.length : 0,
            orderTotal: doc.order.totalAmount
        });
    }
});

const Table = mongoose.model('Table', tableSchema);

module.exports = Table;