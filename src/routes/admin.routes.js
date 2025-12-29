const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');

// Define routes for admin
router.get('/dashboard', adminController.getDashboard);
router.get('/analytics', adminController.getAnalytics);

module.exports = router;