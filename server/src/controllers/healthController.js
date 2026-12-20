const { HealthRecord, Cattle } = require('../models');

// Get all health records for the farm
exports.getHealthRecords = async (req, res) => {
    try {
        const { type } = req.query; // Filter by Vaccination, Treatment, etc.
        const whereClause = { farmId: req.user.farmId };

        if (type) {
            whereClause.type = type;
        }

        const records = await HealthRecord.findAll({
            where: whereClause,
            include: [{
                model: Cattle,
                attributes: ['tag_number', 'breed']
            }],
            order: [['date', 'DESC']]
        });
        res.json(records);
    } catch (error) {
        console.error('Error fetching health records:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get health records by Cattle ID
exports.getHealthRecordsByCattleId = async (req, res) => {
    try {
        const { cattleId } = req.params;
        const records = await HealthRecord.findAll({
            where: {
                farmId: req.user.farmId,
                cattleId: cattleId
            },
            include: [{
                model: Cattle,
                attributes: ['tag_number']
            }],
            order: [['date', 'DESC']]
        });
        res.json(records);
    } catch (error) {
        console.error('Error fetching cattle health history:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get single record
exports.getHealthRecordById = async (req, res) => {
    try {
        const record = await HealthRecord.findOne({
            where: { id: req.params.id, farmId: req.user.farmId },
            include: [{ model: Cattle, attributes: ['tag_number'] }]
        });

        if (!record) {
            return res.status(404).json({ message: 'Health record not found' });
        }
        res.json(record);
    } catch (error) {
        console.error('Error fetching health record:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create new health record
exports.createHealthRecord = async (req, res) => {
    try {
        const { cattleId, type, date, diagnosis, treatment, vaccine_name, next_due_date, notes, status } = req.body;

        // Verify cattle belongs to farm
        const cattle = await Cattle.findOne({
            where: { id: cattleId, farmId: req.user.farmId }
        });

        if (!cattle) {
            return res.status(404).json({ message: 'Cattle not found or access denied' });
        }

        const record = await HealthRecord.create({
            farmId: req.user.farmId,
            cattleId,
            type,
            date,
            diagnosis,
            treatment,
            vaccine_name,
            next_due_date: next_due_date || null,
            notes,
            status
        });

        res.status(201).json(record);
    } catch (error) {
        console.error('Error creating health record:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Update record
exports.updateHealthRecord = async (req, res) => {
    try {
        const record = await HealthRecord.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!record) {
            return res.status(404).json({ message: 'Record not found' });
        }

        const updates = { ...req.body };
        if (updates.next_due_date === '') updates.next_due_date = null;
        await record.update(updates, {
            fields: ['type', 'date', 'diagnosis', 'treatment', 'vaccine_name', 'next_due_date', 'notes', 'status']
        });
        res.json(record);
    } catch (error) {
        console.error('Error updating health record:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Delete record
exports.deleteHealthRecord = async (req, res) => {
    try {
        const record = await HealthRecord.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!record) {
            return res.status(404).json({ message: 'Record not found' });
        }

        await record.destroy();
        res.json({ message: 'Record deleted successfully' });
    } catch (error) {
        console.error('Error deleting health record:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
