const { Cattle } = require('../models');

// @desc    Add new cattle
// @route   POST /api/cattle
// @access  Private (Admin/Manager/Vet)
exports.createCattle = async (req, res) => {
    try {
        const { tag_number, breed, dob, gender, weight, category, photo_url, status } = req.body;
        const farmId = req.user.farmId;

        // Sanitize weight (handle empty string from frontend)
        const sanitizedWeight = (weight === '' || weight === undefined || weight === null) ? null : weight;

        const cattle = await Cattle.create({
            tag_number,
            breed,
            dob,
            gender,
            weight: sanitizedWeight,
            category,
            photo_url,
            status,
            farmId
        });

        res.status(201).json(cattle);
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ message: 'Cattle with this Tag Number already exists in your farm' });
        }
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get all cattle (with filters)
// @route   GET /api/cattle
// @access  Private
exports.getAllCattle = async (req, res) => {
    try {
        const { status, category, breed } = req.query;
        // Build query
        let query = { farmId: req.user.farmId };
        if (status) query.status = status;
        if (category) query.category = category;
        if (breed) query.breed = breed;

        const cattleList = await Cattle.findAll({
            where: query,
            order: [['createdAt', 'DESC']]
        });

        res.json(cattleList);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get single cattle
// @route   GET /api/cattle/:id
// @access  Private
exports.getCattleById = async (req, res) => {
    try {
        const cattle = await Cattle.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!cattle) {
            return res.status(404).json({ message: 'Cattle not found' });
        }

        res.json(cattle);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update cattle
// @route   PUT /api/cattle/:id
// @access  Private
exports.updateCattle = async (req, res) => {
    try {
        const cattle = await Cattle.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!cattle) {
            return res.status(404).json({ message: 'Cattle not found' });
        }

        // Sanitize weight if it's being updated
        const updates = { ...req.body };
        if (updates.weight === '' || updates.weight === undefined) {
            updates.weight = null;
        }

        await cattle.update(updates);
        res.json(cattle);
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ message: 'Cattle with this Tag Number already exists in your farm' });
        }
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Delete cattle
// @route   DELETE /api/cattle/:id
// @access  Private (Admin/Manager only preference? For now allowing all auth users or restriction?)
// Let's restrict Delete to Owner/Manager usually, but handled in middleware. 
// For now basic implementation.
exports.deleteCattle = async (req, res) => {
    try {
        const cattle = await Cattle.findOne({
            where: { id: req.params.id, farmId: req.user.farmId }
        });

        if (!cattle) {
            return res.status(404).json({ message: 'Cattle not found' });
        }

        await cattle.destroy();
        res.json({ message: 'Cattle removed' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
};
