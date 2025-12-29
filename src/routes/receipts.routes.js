const express = require('express');
const router = express.Router();
const receiptsController = require('../controllers/receipts.controller');

// Define routes for receipts
router.get('/', receiptsController.getAllReceipts);
router.get('/:id', receiptsController.getReceiptById);
router.post('/', receiptsController.createReceipt);
router.put('/:id', receiptsController.updateReceipt);
router.delete('/:id', receiptsController.deleteReceipt);

module.exports = router;