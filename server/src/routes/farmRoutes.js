const express = require('express');
const router = express.Router();
const farmController = require('../controllers/farmController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, farmController.getFarm);
router.put('/', protect, farmController.updateFarm);

module.exports = router;
