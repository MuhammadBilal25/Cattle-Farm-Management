const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    getTransactions,
    getTransactionById,
    createTransaction,
    updateTransaction,
    deleteTransaction,
    getFinancialSummary
} = require('../controllers/transactionController');

router.use(protect);

router.get('/', getTransactions);
router.get('/summary', getFinancialSummary);
router.get('/:id', getTransactionById);
router.post('/', authorize('Admin', 'Manager', 'Accountant'), createTransaction);
router.put('/:id', authorize('Admin', 'Manager', 'Accountant'), updateTransaction);
router.delete('/:id', authorize('Admin', 'Manager'), deleteTransaction);

module.exports = router;
