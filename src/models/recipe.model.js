const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    ingredients: {
        type: [String],
        required: true,
    },
    instructions: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

recipeSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

const Recipe = mongoose.model('Recipe', recipeSchema);

module.exports = Recipe;