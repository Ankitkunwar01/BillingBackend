const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settings.controller');

// Get all settings
router.get('/', settingsController.getSettings);

// Get settings by category
router.get('/category/:category', settingsController.getSettingsByCategory);

// Get a specific setting by ID
router.get('/:id', settingsController.getSettingById);

// Create a new setting
router.post('/', settingsController.createSetting);

// Update a specific setting by ID
router.put('/:id', settingsController.updateSetting);

// Update settings by category
router.put('/category/:category', settingsController.updateSettingsByCategory);

// Delete a specific setting by ID
router.delete('/:id', settingsController.deleteSetting);

module.exports = router;