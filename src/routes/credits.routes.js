const express = require('express');
const router = express.Router();
const creditsController = require('../controllers/credits.controller');

// Define routes for credits
router.post('/', creditsController.createCredit);
router.get('/', creditsController.getCredits);
router.get('/by-credit-id/:creditId', creditsController.getCreditByCreditId);
router.get('/:id', creditsController.getCreditById);
router.put('/by-credit-id/:creditId', creditsController.updateCreditByField);
router.put('/:id', creditsController.updateCredit);
router.delete('/by-credit-id/:creditId', creditsController.deleteCreditByCreditId);
router.delete('/:id', creditsController.deleteCredit);

module.exports = router;