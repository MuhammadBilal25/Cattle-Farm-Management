const { Cattle, MilkProduction, Transaction, Inventory, Task, HealthRecord } = require('../models');
const { Op } = require('sequelize');
const { sequelize } = require('../config/database'); // Assuming standard export

exports.getDashboardStats = async (req, res) => {
    try {
        const farmId = req.user.farmId;

        // 1. Cattle Stats
        const totalCattle = await Cattle.count({ where: { farmId } });
        const cattleByStatus = await Cattle.findAll({
            where: { farmId },
            attributes: ['status', [sequelize.fn('COUNT', sequelize.col('status')), 'count']],
            group: ['status']
        });

        // 2. Milk Production (Last 7 Days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const milkTrends = await MilkProduction.findAll({
            where: {
                farmId,
                date: { [Op.gte]: sevenDaysAgo }
            },
            attributes: [
                'date',
                [sequelize.fn('SUM', sequelize.col('quantity_liters')), 'total_liters']
            ],
            group: ['date'],
            order: [['date', 'ASC']]
        });

        // 3. Financials (Current Month)
        const startOfMonth = new Date();
        startOfMonth.setDate(1);

        const income = await Transaction.sum('amount', {
            where: {
                farmId,
                type: 'Income',
                date: { [Op.gte]: startOfMonth }
            }
        }) || 0;

        const expenseResponse = await Transaction.findAll({
            where: {
                farmId,
                type: 'Expense',
                date: { [Op.gte]: startOfMonth }
            },
            attributes: [
                'category',
                [sequelize.fn('SUM', sequelize.col('amount')), 'total']
            ],
            group: ['category']
        });

        const expense = await Transaction.sum('amount', {
            where: {
                farmId,
                type: 'Expense',
                date: { [Op.gte]: startOfMonth }
            }
        }) || 0;

        // 4. Low Stock Inventory
        const lowStockItems = await Inventory.findAll({
            where: {
                farmId,
                quantity: { [Op.lte]: sequelize.col('low_stock_threshold') }
            },
            limit: 5
        });

        // 5. Pending Tasks
        const taskWhere = { farmId, status: 'Pending' };
        if (!['Admin', 'Manager'].includes(req.user.role)) {
            taskWhere.assignedToId = req.user.id;
        }

        const pendingTasks = await Task.count({
            where: taskWhere
        });

        // 6. Vaccination Alerts (Overdue or Due in next 30 days)
        const today = new Date();
        const thirtyDaysLater = new Date();
        thirtyDaysLater.setDate(today.getDate() + 30);

        const vaccinationAlerts = await HealthRecord.findAll({
            where: {
                farmId,
                type: 'Vaccination',
                status: { [Op.ne]: 'Completed' },
                next_due_date: {
                    [Op.lte]: thirtyDaysLater,
                    [Op.ne]: null // Ensure it's not null
                }
            },
            include: [{
                model: Cattle,
                attributes: ['tag_number']
            }],
            order: [['next_due_date', 'ASC']],
            limit: 5
        });

        res.json({
            cattle: {
                total: totalCattle,
                byStatus: cattleByStatus
            },
            milk: {
                trends: milkTrends
            },
            finance: {
                monthIncome: income,
                monthExpense: expense,
                net: income - expense,
                expenseBreakdown: expenseResponse
            },
            inventory: {
                lowStock: lowStockItems
            },
            tasks: {
                pending: pendingTasks
            },
            health: {
                vaccinationAlerts
            }
        });

    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
