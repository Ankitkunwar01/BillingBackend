const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
    id: {
    type: String,
    required: true,
    unique: true,
  },

  name: {
    type: String,
    required: true,
    trim: true,
  },

  sku: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
  },

  price: {
    type: Number,
    required: true,
    min: 0,
  },

  category: {
    type: String,
    required: true,
    trim: true,
  },

  // NEW: Subcategory field - optional but indexed for fast queries
  subcategory: {
    type: String,
    trim: true,
    default: null,
    index: true, // Important for filtering by subcategory
  },

  description: {
    type: String,
    trim: true,
    default: "",
  },

  // Image field for menu items
  image: {
    type: String,
    trim: true,
    default: null,
  },

  // Optional: Store full path like "Beverages::Hot Drinks" for easy frontend filtering
  subcategoryPath: {
    type: String,
    default: function () {
      return this.subcategory ? `${this.category}::${this.subcategory}` : null;
    },
  },

  isActive: {
    type: Boolean,
    default: true,
  },

  createdAt: {
    type: Date,
    default: Date.now,
    immutable: true,
  },

  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

menuSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const Menu = mongoose.model('Menu', menuSchema);

module.exports = Menu;