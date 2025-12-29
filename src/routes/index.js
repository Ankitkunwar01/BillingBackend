const express = require('express');
const router = express.Router();

// Import route files
const authRoutes = require('./auth.routes');
const billingRoutes = require('./billing.routes');
const creditsRoutes = require('./credits.routes');
const dashboardRoutes = require('./dashboard.routes');
const employeesRoutes = require('./employees.routes');
const inventoryRoutes = require('./inventory.routes');
const menuRoutes = require('./menu.routes');
const ordersRoutes = require('./orders.routes');
const recipesRoutes = require('./recipes.routes');
const reportsRoutes = require('./reports.routes');
const settingsRoutes = require('./settings.routes');
const stockRoutes = require('./stock.routes');
const tablesRoutes = require('./tables.routes');
const usersRoutes = require('./users.routes');
const receiptsRoutes = require('./receipts.routes');
const adminRoutes = require('./admin.routes');

const cashBookRoutes = require("../routes/cashBookRoutes");

// Use route files
router.use('/auth', authRoutes);
router.use('/billing', billingRoutes);
router.use('/credits', creditsRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/employees', employeesRoutes);
router.use('/inventory', inventoryRoutes);
router.use('/menu', menuRoutes);
router.use('/orders', ordersRoutes);
router.use('/recipes', recipesRoutes);
router.use('/reports', reportsRoutes);
router.use('/settings', settingsRoutes);
router.use('/stock', stockRoutes);
router.use('/tables', tablesRoutes);
router.use('/users', usersRoutes);
router.use('/receipts', receiptsRoutes);
router.use('/admin', adminRoutes);
router.use('/admin', cashBookRoutes);

module.exports = router;