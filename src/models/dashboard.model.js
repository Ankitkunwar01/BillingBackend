const mongoose = require('mongoose');

const dashboardSchema = new mongoose.Schema({
    date: {
        type: Date,
        default: Date.now
    },
    totalSales: {
        type: Number,
        default: 0
    },
    totalOrders: {
        type: Number,
        default: 0
    },
    totalRevenue: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model('Dashboard', dashboardSchema);