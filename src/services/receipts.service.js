const Receipt = require('../models/sale.model');

class ReceiptService {
    async createReceipt(receiptData) {
        // Validate required fields
        const { id, date, customer, paymentMethod, lines, totals, amount } = receiptData;
        if (!id || !date || !customer || !paymentMethod || !lines || !totals || !amount) {
            throw new Error('Missing required fields: id, date, customer, paymentMethod, lines, totals, amount');
        }
        
        // Generate receiptNumber if not provided
        if (!receiptData.receiptNumber) {
            receiptData.receiptNumber = `R${Date.now()}${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
        }
        
        const receipt = new Receipt(receiptData);
        return await receipt.save();
    }

    async getAllReceipts() {
        return await Receipt.find().sort({ createdAt: -1 });
    }

    async getReceiptById(receiptId) {
        // Try to find by id field first, then by _id
        let receipt = await Receipt.findOne({ id: receiptId });
        if (!receipt) {
            receipt = await Receipt.findById(receiptId);
        }
        return receipt;
    }

    async updateReceipt(receiptId, updateData) {
        // Try to update by id field first, then by _id
        let receipt = await Receipt.findOneAndUpdate({ id: receiptId }, updateData, { new: true, runValidators: true });
        if (!receipt) {
            receipt = await Receipt.findByIdAndUpdate(receiptId, updateData, { new: true, runValidators: true });
        }
        return receipt;
    }

    async deleteReceipt(receiptId) {
        // Try to delete by id field first, then by _id
        let receipt = await Receipt.findOneAndDelete({ id: receiptId });
        if (!receipt) {
            receipt = await Receipt.findByIdAndDelete(receiptId);
        }
        return receipt;
    }
}

module.exports = new ReceiptService();