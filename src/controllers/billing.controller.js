const BillingService = require('../services/billing.service');

class BillingController {
    async createBill(req, res) {
        try {
            const billData = req.body;
            const newBill = await BillingService.createBill(billData);
            res.status(201).json(newBill);
        } catch (error) {
            res.status(500).json({ message: 'Error creating bill', error: error.message });
        }
    }

    async getBills(req, res) {
        try {
            const bills = await BillingService.getAllBills();
            res.status(200).json(bills);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching bills', error: error.message });
        }
    }

    async getBillById(req, res) {
        try {
            const { id } = req.params;
            const bill = await BillingService.getBillById(id);
            if (!bill) {
                return res.status(404).json({ message: 'Bill not found' });
            }
            res.status(200).json(bill);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching bill', error: error.message });
        }
    }

    async updateBill(req, res) {
        try {
            const { id } = req.params;
            const billData = req.body;
            const updatedBill = await BillingService.updateBill(id, billData);
            if (!updatedBill) {
                return res.status(404).json({ message: 'Bill not found' });
            }
            res.status(200).json(updatedBill);
        } catch (error) {
            res.status(500).json({ message: 'Error updating bill', error: error.message });
        }
    }

    async deleteBill(req, res) {
        try {
            const { id } = req.params;
            const deletedBill = await BillingService.deleteBill(id);
            if (!deletedBill) {
                return res.status(404).json({ message: 'Bill not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting bill', error: error.message });
        }
    }
}

module.exports = new BillingController();