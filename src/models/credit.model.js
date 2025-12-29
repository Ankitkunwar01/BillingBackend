const mongoose = require('mongoose');

const creditSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    dueDate: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Paid', 'Overdue'],
        default: 'Pending'
    },
    orderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order',
        required: false
    },
    receiptId: {
        type: String,
        required: false
    },
    paymentMethod: {
        type: String,
        required: false
    },
    creditId: {
        type: String,
        required: false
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

creditSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const Credit = mongoose.model('Credit', creditSchema);

module.exports = Credit;