const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { getDashboardStats } = require('../controllers/reportController');

router.use(protect);

router.get('/dashboard', getDashboardStats);

module.exports = router;
