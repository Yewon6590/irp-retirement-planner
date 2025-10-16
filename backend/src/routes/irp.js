const express = require('express');
const router = express.Router();
const irpController = require('../controllers/irpController');
const authenticate = require('../middleware/auth');

router.get('/plans', irpController.getAllPlans);
router.get('/plans/:id', irpController.getPlan);
router.get('/recommendations', authenticate, irpController.getRecommendations);
router.post('/compare', irpController.comparePlans);
router.post('/simulate', authenticate, irpController.simulate);

module.exports = router;
