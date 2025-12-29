const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
    key: {
        type: String,
        required: true,
        unique: true
    },
    value: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['businessProfile', 'defaults', 'printersReceipts']
    },
    description: {
        type: String,
        default: ''
    }
}, { timestamps: true });

const Setting = mongoose.model('Setting', settingSchema);

module.exports = Setting;