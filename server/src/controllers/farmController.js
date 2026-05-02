const Farm = require('../models/Farm');

exports.getFarm = async (req, res) => {
    try {
        // Assuming single farm system for now, or get the first one
        // In a multi-tenant system, this would be filtered by user's farmID
        let farm = await Farm.findOne();

        if (!farm) {
            // Create a default one if none exists (Auto-setup)
            farm = await Farm.create({
                name: 'My Cattle Farm',
                location: 'Unknown Location',
                description: 'A default cattle farm description.',
                contact_number: '',
                email: ''
            });
        }

        res.json(farm);
    } catch (error) {
        console.error('Error fetching farm details:', error);
        res.status(500).json({ message: 'Server error fetching farm details' });
    }
};

exports.updateFarm = async (req, res) => {
    try {
        let farm = await Farm.findOne();
        if (!farm) {
            return res.status(404).json({ message: 'Farm not found' });
        }

        const { name, location, description, contact_number, email } = req.body;

        farm.name = name || farm.name;
        farm.location = location || farm.location;
        farm.description = description || farm.description;
        farm.contact_number = contact_number || farm.contact_number;
        farm.email = email || farm.email;

        await farm.save();
        res.json(farm);
    } catch (error) {
        console.error('Error updating farm details:', error);
        res.status(500).json({ message: 'Server error updating farm details' });
    }
};
