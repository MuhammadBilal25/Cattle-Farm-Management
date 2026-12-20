const express = require('express');
const router = express.Router();
const farmController = require('../controllers/farmController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, farmController.getFarm);
router.put('/', protect, authorize('Admin'), farmController.updateFarm);

module.exports = router;
