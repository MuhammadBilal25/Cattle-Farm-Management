const { Task, User } = require('../models');
const managementRoles = ['Admin', 'Manager'];

const findAssignee = (id, farmId) => User.findOne({ where: { id, farmId }, attributes: ['id'] });

// Get all tasks
exports.getTasks = async (req, res) => {
    try {
        const { status, assignedTo } = req.query;
        const whereClause = { farmId: req.user.farmId };

        if (status) whereClause.status = status;

        // Role-based filtering
        if (!managementRoles.includes(req.user.role)) {
            whereClause.assignedToId = req.user.id;
        } else {
            // If Admin/Manager, allow filtering by assignedTo query param
            if (assignedTo) whereClause.assignedToId = assignedTo;
        }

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
        if (!managementRoles.includes(req.user.role)) {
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
        const farmId = req.user.farmId;
        if (assigned_to && !await findAssignee(assigned_to, farmId)) {
            return res.status(400).json({ message: 'Select an assignee from your farm' });
        }

        const task = await Task.create({
            farmId,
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
        const canManage = managementRoles.includes(req.user.role);
        if (!canManage) {
            whereClause.assignedToId = req.user.id;
        }

        const task = await Task.findOne({
            where: whereClause
        });

        if (!task) return res.status(404).json({ message: 'Task not found or unauthorized' });

        if (canManage) {
            const { description, assigned_to, due_date, status, priority } = req.body;
            const assignedToId = assigned_to !== undefined ? assigned_to || null : req.body.assignedToId;
            if (assignedToId && !await findAssignee(assignedToId, req.user.farmId)) {
                return res.status(400).json({ message: 'Select an assignee from your farm' });
            }
            await task.update({ description, assignedToId, due_date, status, priority });
        } else {
            await task.update({ status: req.body.status });
        }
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
