// routes/menu.routes.js

const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menu.controller');
const upload = require('../config/multer');

/**
 * @route   GET /api/menu
 * @desc    Get all menu items (with optional filters)
 * @access  Public
 * @query   ?category=Beverages
 *          ?subcategory=Hot Coffee
 *          ?search=cappuccino
 */
router.get('/', menuController.getAllMenuItems);

/**
 * @route   GET /api/menu/tree
 * @desc    Get full category → subcategories tree
 * @access  Public
 * @example { "Beverages": ["Hot Coffee", "Cold Coffee"], "Food": [...] }
 */
router.get('/tree', menuController.getCategoryTree);

/**
 * @route   GET /api/menu/categories
 * @desc    Get list of all unique categories
 * @access  Public
 */
router.get('/categories', menuController.getCategories);

/**
 * @route   GET /api/menu/subcategories
 * @desc    Get all subcategories (optional: ?category=Beverages)
 * @access  Public
 */
router.get('/subcategories', menuController.getSubcategories);

/**
 * @route   GET /api/menu/:id
 * @desc    Get single menu item by custom `id` (e.g., ITEM123ABC)
 * @access  Public
 */
router.get('/:id', menuController.getMenuItemById);

/**
 * @route   POST /api/menu
 * @desc    Create new menu item
 * @access  Private (add auth middleware if needed)
 */
router.post('/', upload.single('image'), menuController.createMenuItem);

/**
 * @route   PUT /api/menu/:id
 * @desc    Update menu item by custom `id`
 * @access  Private
 */
router.put('/:id', upload.single('image'), menuController.updateMenuItem);

/**
 * @route   DELETE /api/menu/:id
 * @desc    Soft delete menu item (sets isActive = false)
 * @access  Private
 */
router.delete('/:id', menuController.deleteMenuItem);

module.exports = router;