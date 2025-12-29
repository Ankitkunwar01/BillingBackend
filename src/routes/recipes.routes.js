const express = require('express');
const router = express.Router();
const recipesController = require('../controllers/recipes.controller');

// Define routes for recipes
router.get('/', recipesController.getAllRecipes);
router.get('/:id', recipesController.getRecipeById);
router.post('/', recipesController.createRecipe);
router.put('/:id', recipesController.updateRecipe);
router.delete('/:id', recipesController.deleteRecipe);

module.exports = router;