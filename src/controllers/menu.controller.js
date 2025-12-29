// controllers/menu.controller.js

const Menu = require('../models/menu.model'); // Make sure path is correct
const upload = require('../config/multer');

// Get all active menu items (with optional filtering)
const getAllMenuItems = async (req, res) => {
  console.log("fetching menueee");
  try {
    const { category, subcategory, search } = req.query;

    // Build filter object
    const filter = { isActive: true };

    if (category) filter.category = category;
    if (subcategory) filter.subcategory = subcategory;
    if (search) {
      filter.name = { $regex: search, $options: 'i' }; // Case-insensitive search
    }

    const menuItems = await Menu.find(filter)
      .sort({ category: 1, subcategory: 1, name: 1 })
      .select('-__v') // Exclude version key
      .lean();

    res.status(200).json(menuItems);
  } catch (error) {
    console.error('Error fetching menu items:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single menu item by custom `id` (not _id)
const getMenuItemById = async (req, res) => {
  try {
    const menuItem = await Menu.findOne({ 
      id: req.params.id, 
      isActive: true 
    }).lean();

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.status(200).json(menuItem);
  } catch (error) {
    console.error('Error fetching item:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create new menu item
const createMenuItem = async (req, res) => {
  try {
    const { id, name, sku, price, category, subcategory, description } = req.body;

    // Validation
    if (!id || !name || !sku || !price || !category) {
      return res.status(400).json({ message: 'Missing required fields: id, name, sku, price, category' });
    }

    // Check for duplicates
    const exists = await Menu.findOne({
      $or: [{ id }, { sku }]
    });

    if (exists) {
      return res.status(400).json({
        message: exists.id === id
          ? 'Item with this ID already exists'
          : 'SKU already in use'
      });
    }

    // Handle image upload
    let imageUrl = null;
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const menuItem = new Menu({
      id,
      name: name.trim(),
      sku: sku.toUpperCase(),
      price,
      category: category.trim(),
      subcategory: subcategory?.trim() || null,
      description: description?.trim() || '',
      image: imageUrl,
    });

    await menuItem.save();

    res.status(201).json({
      message: 'Menu item created successfully',
      data: menuItem
    });
  } catch (error) {
    console.error('Create error:', error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Duplicate ID or SKU' });
    }
    res.status(400).json({ message: error.message });
  }
};

// Update menu item
const updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // Prevent updating the custom `id` field
    delete updates.id;
    delete updates._id;

    // Handle image upload if provided
    if (req.file) {
      updates.image = `/uploads/${req.file.filename}`;
    }

    const menuItem = await Menu.findOneAndUpdate(
      { id, isActive: true },
      { ...updates, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.status(200).json({
      message: 'Menu item updated successfully',
      data: menuItem
    });
  } catch (error) {
    console.error('Update error:', error);
    if (error.code === 11000) {
      return res.status(400).json({ message: 'SKU already exists' });
    }
    res.status(400).json({ message: error.message });
  }
};

// Soft delete (set isActive = false)
const deleteMenuItem = async (req, res) => {
  try {
    const menuItem = await Menu.findOneAndUpdate(
      { id: req.params.id },
      { isActive: false, updatedAt: Date.now() },
      { new: true }
    );

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    res.status(200).json({
      message: 'Menu item deleted successfully',
      data: menuItem
    });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all unique categories
const getCategories = async (req, res) => {
  try {
    const categories = await Menu.distinct('category', { isActive: true });
    res.status(200).json(categories.sort());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all unique subcategories (optionally filtered by category)
const getSubcategories = async (req, res) => {
  try {
    const { category } = req.query;

    const filter = { isActive: true, subcategory: { $ne: null } };
    if (category) filter.category = category;

    const subcategories = await Menu.distinct('subcategory', filter);
    res.status(200).json(subcategories.sort());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get full category tree: { category: [subcategory1, subcategory2] }
const getCategoryTree = async (req, res) => {
  try {
    const pipeline = [
      { $match: { isActive: true } },
      {
        $group: {
          _id: '$category',
          subcategories: {
            $addToSet: '$subcategory'
          }
        }
      },
      {
        $project: {
          category: '$_id',
          subcategories: {
            $filter: {
              input: '$subcategories',
              cond: { $ne: ['$$this', null] }
            }
          },
          _id: 0
        }
      },
      { $sort: { category: 1 } }
    ];

    const result = await Menu.aggregate(pipeline);

    // Convert to object format: { "Beverages": ["Hot", "Cold"], "Food": [...] }
    const tree = {};
    result.forEach(item => {
      tree[item.category] = item.subcategories.sort();
    });

    res.status(200).json(tree);
  } catch (error) {
    console.error('Error fetching category tree:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getAllMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  getCategories,
  getSubcategories,
  getCategoryTree
};