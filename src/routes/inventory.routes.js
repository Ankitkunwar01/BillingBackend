const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventory.controller');

// Define routes for inventory
router.get('/', inventoryController.getAllInventory);
router.get('/:id', inventoryController.getInventoryById);
router.post('/', inventoryController.createInventory);
router.put('/:id', inventoryController.updateInventory);
router.delete('/:id', inventoryController.deleteInventory);

module.exports = router;