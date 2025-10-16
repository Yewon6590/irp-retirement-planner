const express = require('express');
const router = express.Router();
const portfolioController = require('../controllers/portfolioController');
const authenticate = require('../middleware/auth');

// All routes require authentication
router.use(authenticate);

router.post('/', portfolioController.createPortfolio);
router.get('/', portfolioController.getPortfolios);
router.get('/:id', portfolioController.getPortfolio);
router.delete('/:id', portfolioController.deletePortfolio);
router.post('/:portfolioId/assets', portfolioController.addAsset);
router.get('/:portfolioId/allocation', portfolioController.getAssetAllocation);

module.exports = router;
