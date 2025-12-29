const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    reportType: {
        type: String,
        required: true
    },
    period: {
        type: String,
        required: true
    },
    startDate: {
        type: Date,
        required: false
    },
    endDate: {
        type: Date,
        required: false
    },
    revenue: {
        type: Number,
        default: 0
    },
    cashPayments: {
        type: Number,
        default: 0
    },
    qrWalletPayments: {
        type: Number,
        default: 0
    },
    totalDiscount: {
        type: Number,
        default: 0
    },
    totalCredits: {
        type: Number,
        default: 0
    },
    totalReceipts: {
        type: Number,
        default: 0
    },
    data: {
        type: mongoose.Schema.Types.Mixed,
        required: false
    },
    generatedAt: {
        type: Date,
        default: Date.now
    },
    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Employee',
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

reportSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const Report = mongoose.model('Report', reportSchema);

module.exports = Report;