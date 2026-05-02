const { Task, User } = require('../models');
const { Op } = require('sequelize');

// Get all tasks
exports.getTasks = async (req, res) => {
    try {
        const { status, assignedTo } = req.query;
        const whereClause = { farmId: req.user.farmId };

        console.log('DEBUG: User Role:', req.user.role, 'User ID:', req.user.id);

        if (status) whereClause.status = status;

        // Role-based filtering
        if (!['Admin', 'Manager'].includes(req.user.role)) {
            // Restrict to tasks assigned to the current user
            // We use Op.or to include tasks assigned explicitly OR potentially unassigned if logic requires (usually just assigned)
            // But per request: "only shown the vet it wil nit shown the Worker" -> implies strict assignment check.
            whereClause.assignedToId = req.user.id;
            console.log('DEBUG: Restricting query to assignedToId:', req.user.id);
        } else {
            // If Admin/Manager, allow filtering by assignedTo query param
            if (assignedTo) whereClause.assignedToId = assignedTo;
        }

        console.log('DEBUG: Final WhereClause:', JSON.stringify(whereClause, null, 2));

        const tasks = await Task.findAll({
            where: whereClause,
            include: [
                { model: User, as: 'Assignee', attributes: ['name', 'email'] }
            ],
            order: [['due_date', 'ASC']]
        });
        res.json(tasks);
    } catch (error) {
        console.error('Error fetching tasks:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get single task
exports.getTaskById = async (req, res) => {
    try {
        const whereClause = { id: req.params.id, farmId: req.user.farmId };

        // Role-based security: Non-Admins/Managers can only view their own assigned tasks
        if (!['Admin', 'Manager'].includes(req.user.role)) {
            whereClause.assignedToId = req.user.id;
        }

        const task = await Task.findOne({
            where: whereClause,
            include: [{ model: User, as: 'Assignee', attributes: ['name', 'id'] }]
        });

        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.json(task);
    } catch (error) {
        console.error('Error fetching task:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create task
exports.createTask = async (req, res) => {
    try {
        const { description, assigned_to, due_date, status, priority } = req.body;

        const task = await Task.create({
            farmId: req.user.farmId,
            title: description, // Use description as title since frontend sends description
            description,
            assignedToId: assigned_to || null, // Map frontend 'assigned_to' to DB 'assignedToId'
            due_date,
            status: status || 'Pending',
            priority: priority || 'Medium'
        });

        res.status(201).json(task);
    } catch (error) {
        console.error('Error creating task:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update task
exports.updateTask = async (req, res) => {
    try {
        const whereClause = { id: req.params.id, farmId: req.user.farmId };

        // Role-based security: Non-Admins/Managers can only update their own assigned tasks
        if (!['Admin', 'Manager'].includes(req.user.role)) {
            whereClause.assignedToId = req.user.id;
        }

        const task = await Task.findOne({
            where: whereClause
        });

        if (!task) return res.status(404).json({ message: 'Task not found or unauthorized' });

        await task.update(req.body);
        res.json(task);
    } catch (error) {
        console.error('Error updating task:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete task
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!task) return res.status(404).json({ message: 'Task not found' });

        await task.destroy();
        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        console.error('Error deleting task:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
