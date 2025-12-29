const express = require('express');
const router = express.Router();
const reportsController = require('../controllers/reports.controller');

// Define routes for reports
router.get('/', reportsController.getAllReports);
router.get('/:id', reportsController.getReportById);
router.post('/', reportsController.createReport);
router.put('/:id', reportsController.updateReport);
router.delete('/:id', reportsController.deleteReport);

module.exports = router;
