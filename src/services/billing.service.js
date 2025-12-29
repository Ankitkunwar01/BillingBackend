const Billing = require('../models/billing.model');

class BillingService {
    async createBill(billData) {
        const bill = new Billing(billData);
        return await bill.save();
    }

    async getAllBills() {
        return await Billing.find();
    }

    async getBillById(billId) {
        return await Billing.findById(billId);
    }

    async updateBill(billId, updateData) {
        return await Billing.findByIdAndUpdate(billId, updateData, { new: true });
    }

    async deleteBill(billId) {
        return await Billing.findByIdAndDelete(billId);
    }
}

module.exports = new BillingService();