const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    getHealthRecords,
    getHealthRecordById,
    getHealthRecordsByCattleId,
    createHealthRecord,
    updateHealthRecord,
    deleteHealthRecord
} = require('../controllers/healthController');

router.use(protect); // Protect all routes

router.get('/', getHealthRecords);
router.get('/:id', getHealthRecordById);
// Get health records by Cattle ID
router.get('/cattle/:cattleId', getHealthRecordsByCattleId);
router.post('/', authorize('Admin', 'Manager', 'Vet'), createHealthRecord);
router.put('/:id', authorize('Admin', 'Manager', 'Vet'), updateHealthRecord);
router.delete('/:id', authorize('Admin', 'Manager'), deleteHealthRecord);

module.exports = router;
