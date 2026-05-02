const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    getInventory,
    getItemById,
    createItem,
    updateItem,
    deleteItem
} = require('../controllers/inventoryController');

router.use(protect);

router.get('/', getInventory);
router.get('/:id', getItemById);
router.post('/', authorize('Admin', 'Manager'), createItem);
router.put('/:id', authorize('Admin', 'Manager', 'Worker'), updateItem); // Workers can update stock (e.g. usage)
router.delete('/:id', authorize('Admin', 'Manager'), deleteItem);

module.exports = router;
