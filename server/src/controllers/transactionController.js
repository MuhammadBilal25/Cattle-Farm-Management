const { Transaction } = require('../models');
const { Op } = require('sequelize');

// Get all transactions
exports.getTransactions = async (req, res) => {
    try {
        const { type, startDate, endDate } = req.query;
        const whereClause = { farmId: req.user.farmId };

        if (type) {
            whereClause.type = type;
        }

        if (startDate && endDate) {
            whereClause.date = {
                [Op.between]: [startDate, endDate]
            };
        }

        const transactions = await Transaction.findAll({
            where: whereClause,
            order: [['date', 'DESC']]
        });
        res.json(transactions);
    } catch (error) {
        console.error('Error fetching transactions:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get single transaction
exports.getTransactionById = async (req, res) => {
    try {
        const transaction = await Transaction.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!transaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }
        res.json(transaction);
    } catch (error) {
        console.error('Error fetching transaction:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create new transaction
exports.createTransaction = async (req, res) => {
    try {
        const { type, category, amount, date, description } = req.body;

        const transaction = await Transaction.create({
            farmId: req.user.farmId,
            type,
            category,
            amount,
            date,
            description
        });

        res.status(201).json(transaction);
    } catch (error) {
        console.error('Error creating transaction:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update transaction
exports.updateTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!transaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }

        await transaction.update(req.body);
        res.json(transaction);
    } catch (error) {
        console.error('Error updating transaction:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete transaction
exports.deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!transaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }

        await transaction.destroy();
        res.json({ message: 'Transaction deleted successfully' });
    } catch (error) {
        console.error('Error deleting transaction:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get Financial Summary (Totals)
exports.getFinancialSummary = async (req, res) => {
    try {
        const income = await Transaction.sum('amount', {
            where: { farmId: req.user.farmId, type: 'Income' }
        }) || 0;

        const expense = await Transaction.sum('amount', {
            where: { farmId: req.user.farmId, type: 'Expense' }
        }) || 0;

        res.json({
            totalIncome: income,
            totalExpense: expense,
            netProfit: income - expense
        });
    } catch (error) {
        console.error('Error fetching financial summary:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
