const express = require('express');
const { getDashboardStats } = require('../../controllers/analytics-dashboard/analyticsController');
const { protect } = require('../../middleware/authMiddleware');

const router = express.Router();

router.get('/stats', protect, getDashboardStats);

module.exports = router;
