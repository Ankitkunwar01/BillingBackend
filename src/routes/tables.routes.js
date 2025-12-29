const express = require('express');
const router = express.Router();
const tablesController = require('../controllers/tables.controller');

// Define routes for tables
router.get('/', tablesController.getAllTables);
router.post('/', tablesController.createTable);
router.get('/:id', tablesController.getTableById);
router.put('/:id', tablesController.updateTable);
router.delete('/:id', tablesController.deleteTable);
router.patch('/:id', tablesController.updateStatus);
router.patch('/:id/clear-order', tablesController.clearOrder);
router.patch('/:id/merged', tablesController.updateMergedTable); // Add route for merged table updates

module.exports = router;