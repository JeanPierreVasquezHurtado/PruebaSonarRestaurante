// backend/routes/reportRoutes.js
const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/sales-summary', protect, admin, reportController.getSalesSummary);
router.get('/top-items', protect, admin, reportController.getTopSellingItems);

module.exports = router;