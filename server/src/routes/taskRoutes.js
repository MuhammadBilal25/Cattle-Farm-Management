const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} = require('../controllers/taskController');

router.use(protect);

router.get('/', getTasks);
router.get('/:id', getTaskById);
router.post('/', authorize('Admin', 'Manager'), createTask);
router.put('/:id', updateTask); // Workers can update status (e.g. from Pending to In Progress)
router.delete('/:id', authorize('Admin', 'Manager'), deleteTask);

module.exports = router;
