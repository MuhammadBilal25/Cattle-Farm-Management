const express = require('express');
const router = express.Router();
const {
    createCattle,
    getAllCattle,
    getCattleById,
    updateCattle,
    deleteCattle
} = require('../controllers/cattleController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Base route: /api/cattle

router.route('/')
    .post(protect, authorize('Admin', 'Manager', 'Vet'), createCattle)
    .get(protect, authorize('Admin', 'Manager', 'Vet'), getAllCattle);

router.route('/:id')
    .get(protect, authorize('Admin', 'Manager', 'Vet'), getCattleById)
    .put(protect, authorize('Admin', 'Manager', 'Vet'), updateCattle)
    .delete(protect, authorize('Admin', 'Manager'), deleteCattle);

module.exports = router;
