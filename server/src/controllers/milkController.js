const { MilkProduction, Cattle } = require('../models');
const { Op } = require('sequelize');

exports.getMilkCattle = async (req, res) => {
    try {
        const cattle = await Cattle.findAll({
            where: {
                farmId: req.user.farmId,
                [Op.or]: [{ category: 'Dairy' }, { gender: 'Female' }]
            },
            attributes: ['id', 'tag_number', 'breed'],
            order: [['tag_number', 'ASC']]
        });
        res.json(cattle);
    } catch (error) {
        console.error('Error fetching milk cattle:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get all milk records
exports.getMilkRecords = async (req, res) => {
    try {
        const { date } = req.query;
        const whereClause = { farmId: req.user.farmId };

        if (date) {
            whereClause.date = date;
        }

        const records = await MilkProduction.findAll({
            where: whereClause,
            include: [{
                model: Cattle,
                attributes: ['tag_number', 'breed']
            }],
            order: [['date', 'DESC']]
        });
        res.json(records);
    } catch (error) {
        console.error('Error fetching milk records:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get single record
exports.getMilkRecordById = async (req, res) => {
    try {
        const record = await MilkProduction.findOne({
            where: { id: req.params.id, farmId: req.user.farmId },
            include: [{ model: Cattle, attributes: ['tag_number'] }]
        });

        if (!record) {
            return res.status(404).json({ message: 'Record not found' });
        }
        res.json(record);
    } catch (error) {
        console.error('Error fetching milk record:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create new milk record
exports.createMilkRecord = async (req, res) => {
    try {
        const { cattleId, date, session, quantity_liters, fat_content } = req.body;

        // Verify cattle belongs to farm
        const cattle = await Cattle.findOne({
            where: { id: cattleId, farmId: req.user.farmId }
        });

        if (!cattle) {
            return res.status(404).json({ message: 'Cattle not found or access denied' });
        }

        // Check availability (optional: Business logic to prevent duplicate entry for same cow/date/session)
        const existing = await MilkProduction.findOne({
            where: {
                farmId: req.user.farmId,
                cattleId,
                date,
                session
            }
        });

        if (existing) {
            return res.status(400).json({ message: 'Milk record already exists for this cow on this date and session.' });
        }

        const record = await MilkProduction.create({
            farmId: req.user.farmId,
            cattleId,
            date,
            session,
            quantity_liters: parseFloat(quantity_liters),
            fat_content: fat_content && fat_content !== '' ? parseFloat(fat_content) : null
        });

        res.status(201).json(record);
    } catch (error) {
        console.error('Error creating milk record:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update record
exports.updateMilkRecord = async (req, res) => {
    try {
        const record = await MilkProduction.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!record) {
            return res.status(404).json({ message: 'Record not found' });
        }

        const updates = { ...req.body };
        if (updates.quantity_liters) updates.quantity_liters = parseFloat(updates.quantity_liters);
        if (updates.fat_content === '' || updates.fat_content === null) {
            updates.fat_content = null;
        } else if (updates.fat_content) {
            updates.fat_content = parseFloat(updates.fat_content);
        }

        await record.update(updates);
        res.json(record);
    } catch (error) {
        console.error('Error updating milk record:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete record
exports.deleteMilkRecord = async (req, res) => {
    try {
        const record = await MilkProduction.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!record) {
            return res.status(404).json({ message: 'Record not found' });
        }

        await record.destroy();
        res.json({ message: 'Record deleted successfully' });
    } catch (error) {
        console.error('Error deleting milk record:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
