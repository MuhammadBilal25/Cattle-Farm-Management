const express = require('express');
const router = express.Router();
const { register } = require('../controllers/authController');
const { getUsers, updateUser, deleteUser } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Create a new user (Admin only)
router.post('/', protect, authorize('Admin'), register);

// Get all users (Admin only)
router.get('/', protect, authorize('Admin', 'Manager'), getUsers);

// Update user (Admin only)
router.put('/:id', protect, authorize('Admin'), updateUser);

// Delete user (Admin only)
router.delete('/:id', protect, authorize('Admin'), deleteUser);

module.exports = router;
