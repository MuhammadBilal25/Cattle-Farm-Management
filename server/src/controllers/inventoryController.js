const { Inventory } = require('../models');
const { Op } = require('sequelize');

// Get all inventory items
exports.getInventory = async (req, res) => {
    try {
        const { category } = req.query;
        const whereClause = { farmId: req.user.farmId };

        if (category) {
            whereClause.category = category;
        }

        const items = await Inventory.findAll({
            where: whereClause,
            order: [['item_name', 'ASC']]
        });
        res.json(items);
    } catch (error) {
        console.error('Error fetching inventory:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get single item
exports.getItemById = async (req, res) => {
    try {
        const item = await Inventory.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }
        res.json(item);
    } catch (error) {
        console.error('Error fetching item:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create new item
exports.createItem = async (req, res) => {
    try {
        const { item_name, category, quantity, unit, low_stock_threshold, supplier_info } = req.body;

        const item = await Inventory.create({
            farmId: req.user.farmId,
            item_name,
            category,
            quantity,
            unit,
            low_stock_threshold,
            supplier_info
        });

        res.status(201).json(item);
    } catch (error) {
        console.error('Error creating item:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update item (restock or consume)
exports.updateItem = async (req, res) => {
    try {
        const item = await Inventory.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        const fields = req.user.role === 'Worker'
            ? ['quantity']
            : ['item_name', 'category', 'quantity', 'unit', 'low_stock_threshold', 'supplier_info'];
        await item.update(req.body, { fields });
        res.json(item);
    } catch (error) {
        console.error('Error updating item:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete item
exports.deleteItem = async (req, res) => {
    try {
        const item = await Inventory.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        await item.destroy();
        res.json({ message: 'Item deleted successfully' });
    } catch (error) {
        console.error('Error deleting item:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
