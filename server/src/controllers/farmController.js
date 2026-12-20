const Farm = require('../models/Farm');

exports.getFarm = async (req, res) => {
    try {
        const farm = await Farm.findByPk(req.user.farmId);
        if (!farm) return res.status(404).json({ message: 'Farm not found' });
        res.json(farm);
    } catch (error) {
        console.error('Error fetching farm details:', error);
        res.status(500).json({ message: 'Server error fetching farm details' });
    }
};

exports.updateFarm = async (req, res) => {
    try {
        const farm = await Farm.findByPk(req.user.farmId);
        if (!farm) return res.status(404).json({ message: 'Farm not found' });

        await farm.update(req.body, {
            fields: ['name', 'location', 'description', 'contact_number', 'email']
        });
        res.json(farm);
    } catch (error) {
        console.error('Error updating farm details:', error);
        res.status(500).json({ message: 'Server error updating farm details' });
    }
};
