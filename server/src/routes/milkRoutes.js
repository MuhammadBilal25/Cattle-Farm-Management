const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    getMilkRecords,
    getMilkCattle,
    getMilkRecordById,
    createMilkRecord,
    updateMilkRecord,
    deleteMilkRecord
} = require('../controllers/milkController');

router.use(protect);

router.get('/', getMilkRecords);
router.get('/cattle', authorize('Admin', 'Manager', 'Worker'), getMilkCattle);
router.get('/:id', getMilkRecordById);
router.post('/', authorize('Admin', 'Manager', 'Worker'), createMilkRecord);
router.put('/:id', authorize('Admin', 'Manager', 'Worker'), updateMilkRecord);
router.delete('/:id', authorize('Admin', 'Manager'), deleteMilkRecord);

module.exports = router;
