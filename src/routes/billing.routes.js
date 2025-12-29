const express = require('express');
const router = express.Router();
const BillingController = require('../controllers/billing.controller');

// Define routes for billing
router.post('/bills', BillingController.createBill);
router.get('/bills', BillingController.getBills);
router.get('/bills/:id', BillingController.getBillById);
router.put('/bills/:id', BillingController.updateBill);
router.delete('/bills/:id', BillingController.deleteBill);

module.exports = router;