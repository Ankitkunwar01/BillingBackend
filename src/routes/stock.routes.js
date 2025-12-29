const express = require('express');
const router = express.Router();
const stockMovementController = require('../controllers/stockMovement.controller');

// Define routes for stock movements
router.get('/', stockMovementController.getAllStockMovements);
router.post('/', stockMovementController.createStockMovement);
router.get('/:id', stockMovementController.getStockMovementById);
router.put('/:id', stockMovementController.updateStockMovement);
router.delete('/:id', stockMovementController.deleteStockMovement);

module.exports = router;