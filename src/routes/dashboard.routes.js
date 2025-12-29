const express = require('express');
const router = express.Router();
const DashboardController = require('../controllers/dashboard.controller');

// Define routes for dashboard
router.get('/', DashboardController.getDashboardData);

module.exports = router;