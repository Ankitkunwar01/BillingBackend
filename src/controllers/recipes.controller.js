const Recipe = require('../models/recipe.model');

class RecipeController {
    async createRecipe(req, res) {
        try {
            const recipe = new Recipe(req.body);
            await recipe.save();
            res.status(201).json(recipe);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async getAllRecipes(req, res) {
        try {
            const recipes = await Recipe.find();
            res.status(200).json(recipes);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getRecipeById(req, res) {
        try {
            const recipe = await Recipe.findById(req.params.id);
            if (!recipe) {
                return res.status(404).json({ message: 'Recipe not found' });
            }
            res.status(200).json(recipe);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async updateRecipe(req, res) {
        try {
            const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!recipe) {
                return res.status(404).json({ message: 'Recipe not found' });
            }
            res.status(200).json(recipe);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async deleteRecipe(req, res) {
        try {
            const recipe = await Recipe.findByIdAndDelete(req.params.id);
            if (!recipe) {
                return res.status(404).json({ message: 'Recipe not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

module.exports = new RecipeController();