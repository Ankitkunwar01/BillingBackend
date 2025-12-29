// services/menu.service.js

const Menu = require('../models/menu.model');

class MenuService {
  /**
   * Create a new menu item
   */
  async createMenuItem(menuData) {
    const { id, name, sku, price, category, subcategory, description, image } = menuData;

    // Required fields validation
    if (!name?.trim()) throw new Error('Item name is required');
    if (!sku?.trim()) throw new Error('SKU is required');
    if (!price || price < 0) throw new Error('Valid price is required');
    if (!category?.trim()) throw new Error('Category is required');

    // Generate custom ID if not provided
    const finalId = id || `ITEM${Date.now()}${Math.random().toString(36).substr(2, 6).toUpperCase()}`;

    // Check for duplicate ID or SKU
    const existing = await Menu.findOne({
      $or: [{ id: finalId }, { sku: sku.toUpperCase().trim() }],
      isActive: true,
    });

    if (existing) {
      if (existing.id === finalId) throw new Error('Menu item ID already exists');
      if (existing.sku === sku.toUpperCase().trim()) throw new Error('SKU already in use');
    }

    const menuItem = new Menu({
      id: finalId,
      name: name.trim(),
      sku: sku.toUpperCase().trim(),
      price: Number(price),
      category: category.trim(),
      subcategory: subcategory?.trim() || null,
      description: description?.trim() || '',
      image: image || null,
      isActive: true,
    });

    await menuItem.save();

    // Emit real-time update
    this.emitMenuUpdate();

    return menuItem;
  }

  /**
   * Get all active menu items with optional filtering
   */
  async getAllMenuItems(filters = {}) {
    const query = { isActive: true };

    if (filters.category) query.category = filters.category;
    if (filters.subcategory) query.subcategory = filters.subcategory;
    if (filters.search) {
      query.name = { $regex: filters.search, $options: 'i' };
    }

    return await Menu.find(query)
      .sort({ category: 1, subcategory: 1, name: 1 })
      .lean();
  }

  /**
   * Get item by custom `id` field
   */
  async getMenuItemById(menuId) {
    if (!menuId) throw new Error('Menu ID is required');
    return await Menu.findOne({ id: menuId, isActive: true }).lean();
  }

  /**
   * Get item by MongoDB _id (rarely used, but kept for flexibility)
   */
  async getMenuItemByMongoId(mongoId) {
    return await Menu.findById(mongoId).lean();
  }

  /**
   * Update menu item by custom `id`
   */
  async updateMenuItem(menuId, updateData) {
    if (!menuId) throw new Error('Menu ID is required');

    // Prevent changing the custom `id`
    delete updateData.id;
    delete updateData._id;

    const menuItem = await Menu.findOneAndUpdate(
      { id: menuId, isActive: true },
      {
        ...updateData,
        name: updateData.name?.trim(),
        category: updateData.category?.trim(),
        subcategory: updateData.subcategory?.trim() || null,
        sku: updateData.sku?.toUpperCase().trim(),
        image: updateData.image || null,
      },
      { new: true, runValidators: true }
    );

    if (!menuItem) {
      throw new Error('Menu item not found or already deleted');
    }

    this.emitMenuUpdate();
    return menuItem;
  }

  /**
   * Soft delete (set isActive = false)
   */
  async deleteMenuItem(menuId) {
    if (!menuId) throw new Error('Menu ID is required');

    const menuItem = await Menu.findOneAndUpdate(
      { id: menuId },
      { isActive: false },
      { new: true }
    );

    if (!menuItem) {
      throw new Error('Menu item not found');
    }

    this.emitMenuUpdate();
    return menuItem;
  }

  /**
   * Get all unique categories
   */
  async getCategories() {
    const categories = await Menu.distinct('category', { isActive: true });
    return categories.sort();
  }

  /**
   * Get all subcategories (optionally filtered by category)
   */
  async getSubcategories(category = null) {
    const filter = { isActive: true, subcategory: { $ne: null } };
    if (category) filter.category = category;

    const subcategories = await Menu.distinct('subcategory', filter);
    return subcategories.sort();
  }

  /**
   * Get category tree: { "Beverages": ["Hot", "Cold"], "Food": [...] }
   */
  async getCategoryTree() {
    const pipeline = [
      { $match: { isActive: true } },
      {
        $group: {
          _id: '$category',
          subcategories: { $addToSet: '$subcategory' },
        },
      },
      {
        $project: {
          category: '$_id',
          subcategories: {
            $filter: {
              input: '$subcategories',
              cond: { $ne: ['$$this', null] },
            },
          },
          _id: 0,
        },
      },
      { $sort: { category: 1 } },
    ];

    const result = await Menu.aggregate(pipeline);

    const tree = {};
    result.forEach((item) => {
      tree[item.category] = item.subcategories.sort();
    });

    return tree;
  }

  /**
   * Emit real-time update via Socket.IO
   */
  emitMenuUpdate() {
    if (global.io) {
      global.io.emit('menuUpdated');
    }
  }
}

// Export a singleton instance
module.exports = new MenuService();