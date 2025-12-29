const Recipe = require('../models/recipe.model');

class RecipeService {
    async createRecipe(recipeData) {
        const recipe = new Recipe(recipeData);
        return await recipe.save();
    }

    async getAllRecipes() {
        return await Recipe.find();
    }

    async getRecipeById(recipeId) {
        return await Recipe.findById(recipeId);
    }

    async updateRecipe(recipeId, recipeData) {
        return await Recipe.findByIdAndUpdate(recipeId, recipeData, { new: true });
    }

    async deleteRecipe(recipeId) {
        return await Recipe.findByIdAndDelete(recipeId);
    }
}

module.exports = new RecipeService();